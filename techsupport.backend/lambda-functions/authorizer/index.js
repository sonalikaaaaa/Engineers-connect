/*const jwt = require('jsonwebtoken');

exports.handler = async (event) => {
  const token = event.authorizationToken;

  if (!token) {
    console.log('❌ Missing token');
    return generatePolicy('user', 'Deny', event.methodArn);
  }

  try {
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
    const methodArn = event.methodArn;

    console.log(`🔐 Decoded JWT:`, decoded);
    console.log(`🔍 methodArn:`, methodArn);

    const parts = methodArn.split('/');
    const httpMethod = parts[parts.length - 2];           // e.g., PUT
    const resourceFull = parts.slice(parts.length - 1)[0]; // e.g., update-engineer/3
    const resource = resourceFull.split('/')[0];           // e.g., update-engineer

    const route = `${httpMethod}/${resource}`;             // e.g., PUT/update-engineer
    console.log(`🔍 Computed route: ${route}`);

    // Admin-only route patterns
    const adminRoutes = ['POST/add-engineer', 'DELETE/delete-engineer', 'PUT/update-engineer', 'POST/send-pdf'];

    const isAdminOnly = adminRoutes.some(prefix => route === prefix);

    if (isAdminOnly && decoded.role !== 'admin') {
      console.log(`🚫 ${decoded.user} is not admin. Denied for ${route}`);
      return generatePolicy(decoded.user, 'Deny', methodArn);
    }

    console.log(`✅ ${decoded.user} authorized for ${route}`);
    return generatePolicy(decoded.user, 'Allow', methodArn);

  } catch (err) {
    console.error('❌ Token verification failed:', err);
    return generatePolicy('user', 'Deny', event.methodArn);
  }
};

function generatePolicy(principalId, effect, resource) {
  return {
    principalId,
    policyDocument: {
      Version: '2012-10-17',
      Statement: [{
        Action: 'execute-api:Invoke',
        Effect: effect,
        Resource: resource
      }]
    }
  };
}*/

const jwt = require('jsonwebtoken');

exports.handler = async (event) => {
  const token = event.authorizationToken;

  if (!token) {
    console.log('❌ Missing token');
    return generatePolicy('user', 'Deny', event.methodArn);
  }

  try {
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
    const methodArn = event.methodArn;

    console.log(`🔐 Decoded JWT:`, decoded);
    console.log(`🔍 methodArn:`, methodArn);

    const parts = methodArn.split('/');
    const httpMethod = parts[parts.length - 2];           // e.g., PUT
    const resourceFull = parts.slice(parts.length - 1)[0]; // e.g., update-engineer/3
    const resource = resourceFull.split('/')[0];           // e.g., update-engineer

    const route = `${httpMethod}/${resource}`;             // e.g., PUT/update-engineer
    console.log(`🔍 Computed route: ${route}`);

    const adminRoutes = ['POST/add-engineer', 'DELETE/delete-engineer', 'PUT/update-engineer', 'POST/send-pdf'];
    const isAdminOnly = adminRoutes.some(prefix => route.toLowerCase().startsWith(prefix.toLowerCase()));

    console.log(`🔍 Checking admin routes: route=${route}, isAdminOnly=${isAdminOnly}, role=${decoded.role}`);

    if (isAdminOnly && decoded.role !== 'admin') {
      console.log(`🚫 ${decoded.user} is not admin. Denied for ${route}`);
      return generatePolicy(decoded.user, 'Deny', methodArn);
    }

    console.log(`✅ ${decoded.user} authorized for ${route}`);

    const apiArn = methodArn.split('/').slice(0, 2).join('/') + '/*';
    return generatePolicy(decoded.user, 'Allow', apiArn);

  } catch (err) {
    console.error('❌ Token verification failed:', err);
    return generatePolicy('user', 'Deny', event.methodArn);
  }
};

function generatePolicy(principalId, effect, resource) {
  return {
    principalId,
    policyDocument: {
      Version: '2012-10-17',
      Statement: [{
        Action: 'execute-api:Invoke',
        Effect: effect,
        Resource: resource
      }]
    }
  };
}

