import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as path from 'path';

export class TechsupportBackendStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const vpc = ec2.Vpc.fromLookup(this, 'VPC', { vpcId: 'vpc-0e877cd14d5b41e98' });
    const subnet1 = ec2.Subnet.fromSubnetId(this, 'Subnet1', 'subnet-09a899ac615ec1519');
    const subnet2 = ec2.Subnet.fromSubnetId(this, 'Subnet2', 'subnet-09255bad9194faa5f');
    const lambdaSG = ec2.SecurityGroup.fromSecurityGroupId(this, 'LambdaSG', 'sg-0d2e20e08475000cc');

    const rdsEnv = {
      DB_HOST: 'database-1.czkgeuueqx2n.us-east-1.rds.amazonaws.com',
      DB_USER: 'admin',
      DB_PASSWORD: '9Y1Jpi74HzTrxYckeOPS',
      DB_NAME: 'sonalikadb',
    };

    const role = iam.Role.fromRoleArn(this, 'LambdaRole', 'arn:aws:iam::869692339604:role/InvokeOtherLambda');

    const mysqlLayer = new lambda.LayerVersion(this, 'Mysql2Layer', {
      code: lambda.Code.fromAsset(path.join(__dirname, '../layers/mysql2-layer')),
      compatibleRuntimes: [lambda.Runtime.NODEJS_18_X],
      description: 'mysql2 Node.js layer',
    });

    const awsSdkLayer = new lambda.LayerVersion(this, 'AwsSdkLayer', {
      code: lambda.Code.fromAsset(path.join(__dirname, '../layers/aws-sdk-layer')),
      compatibleRuntimes: [lambda.Runtime.NODEJS_18_X],
      description: 'AWS SDK Layer',
    });

    const jsonwebtokenLayer = new lambda.LayerVersion(this, 'JWTLayer', {
      code: lambda.Code.fromAsset(path.join(__dirname, '../layers/jsonwebtoken-layer')),
      compatibleRuntimes: [lambda.Runtime.NODEJS_18_X],
      description: 'JWT Layer',
    });

    const csvParserLayer = new lambda.LayerVersion(this, 'CsvParserLayer', {
      code: lambda.Code.fromAsset(path.join(__dirname, '../layers/csv-parser-layer')),
      compatibleRuntimes: [lambda.Runtime.NODEJS_18_X],
      description: 'CSV Parser Layer',
    });

    const authorizerLambda = new lambda.Function(this, 'AuthorizerLambda', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'index.handler',
      functionName: '_techSupportBackendAuthorizer',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda-functions/authorizer')),
      vpc,
      vpcSubnets: { subnets: [subnet1, subnet2] },
      allowPublicSubnet: true,
      securityGroups: [lambdaSG],
      environment: {
        ...rdsEnv,
        JWT_SECRET: 'your_super_secret_key',
      },
      timeout: cdk.Duration.seconds(5),
      layers: [mysqlLayer, jsonwebtokenLayer],
      role,
    });

    const authorizer = new apigateway.TokenAuthorizer(this, 'MechApiAuthorizer', {
      handler: authorizerLambda,
      identitySource: apigateway.IdentitySource.header('Authorization'),
    });

    const createLambda = (id: string, folderName: string, layers: lambda.ILayerVersion[], env: { [key: string]: string } = {}) => {
      return new lambda.Function(this, id, {
        runtime: lambda.Runtime.NODEJS_18_X,
        handler: 'index.handler',
        functionName: `_techSupportBackend${folderName}`,
        code: lambda.Code.fromAsset(path.join(__dirname, `../lambda-functions/${folderName}`)),
        vpc,
        vpcSubnets: { subnets: [subnet1, subnet2] },
        allowPublicSubnet: true,
        securityGroups: [lambdaSG],
        environment: { ...rdsEnv, ...env },
        memorySize: 1024,
        timeout: cdk.Duration.seconds(10),
        layers,
        role,
      });
    };

    const registerLambda = createLambda('RegisterLambda', 'user-register', [mysqlLayer]);
    const loginLambda = createLambda('LoginLambda', 'login', [mysqlLayer, jsonwebtokenLayer], { JWT_SECRET: 'your_super_secret_key' });
    const addEngineerLambda = createLambda('AddEngineerLambda', 'add-engineer', [mysqlLayer]);
    const deleteEngineerLambda = createLambda('DeleteEngineerLambda', 'delete-engineer', [mysqlLayer]);
    const updateEngineerLambda = createLambda('UpdateEngineerLambda', 'update-engineer', [mysqlLayer]);
    const engineerListLambda = createLambda('EngineerListLambda', 'engineer-list', [mysqlLayer]);
    const engineerListNearbyLambda = createLambda('EngineerListNearbyLambda', 'engineer-list-nearby', [mysqlLayer]);
    const sendPdfLambda = createLambda('SendPdfLambda', 'send-pdf', [awsSdkLayer]);

    sendPdfLambda.addToRolePolicy(new iam.PolicyStatement({
      actions: ['ses:SendEmail', 'ses:SendRawEmail'],
      resources: ['*'],
    }));

    const mechApi = new apigateway.RestApi(this, 'MechEngineerAPI', {
      restApiName: 'Mechanical Engineer Service',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'Authorization'],
      },
    });

    const register = mechApi.root.addResource('register');
    register.addMethod('POST', new apigateway.LambdaIntegration(registerLambda));

    const login = mechApi.root.addResource('login');
    login.addMethod('POST', new apigateway.LambdaIntegration(loginLambda));

    const addEngineer = mechApi.root.addResource('add-engineer');
    addEngineer.addMethod('POST', new apigateway.LambdaIntegration(addEngineerLambda), {
      authorizer,
      authorizationType: apigateway.AuthorizationType.CUSTOM,
    });

    const deleteEngineerResource = mechApi.root.addResource('delete-engineer');
    const deleteWithId = deleteEngineerResource.addResource('{id}');
    deleteWithId.addMethod('DELETE', new apigateway.LambdaIntegration(deleteEngineerLambda), {
      authorizer,
      authorizationType: apigateway.AuthorizationType.CUSTOM,
    });

    const updateEngineerResource = mechApi.root.addResource('update-engineer');
    const updateWithId = updateEngineerResource.addResource('{id}');
    updateWithId.addMethod('PUT', new apigateway.LambdaIntegration(updateEngineerLambda), {
      authorizer,
      authorizationType: apigateway.AuthorizationType.CUSTOM,
    });

    const engineerList = mechApi.root.addResource('engineer-list');
    /*engineerList.addMethod('GET', new apigateway.LambdaIntegration(engineerListLambda), {
      authorizer,
      authorizationType: apigateway.AuthorizationType.CUSTOM,
    });*/

    const engineerListNearby = mechApi.root.addResource('engineer-list-nearby');
    /*engineerListNearby.addMethod('GET', new apigateway.LambdaIntegration(engineerListNearbyLambda), {
      authorizer,
      authorizationType: apigateway.AuthorizationType.CUSTOM,
    });*/

    engineerList.addMethod('GET', new apigateway.LambdaIntegration(engineerListLambda));

    engineerListNearby.addMethod('GET', new apigateway.LambdaIntegration(engineerListNearbyLambda));



    const sendPdf = mechApi.root.addResource('send-pdf');
    sendPdf.addMethod('POST', new apigateway.LambdaIntegration(sendPdfLambda), {
      authorizer,
      authorizationType: apigateway.AuthorizationType.CUSTOM,
    });
  }
}
