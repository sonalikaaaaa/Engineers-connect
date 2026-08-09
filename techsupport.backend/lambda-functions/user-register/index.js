const mysql = require('mysql2/promise');

function buildResponse(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Credentials': true,
    },
    body: JSON.stringify(body),
  };
}

exports.handler = async (event) => {
  const { username, password, role } = JSON.parse(event.body);
  const userRole = role || 'user';

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  await connection.execute(
    'INSERT INTO Users (Username, PasswordHash, Role) VALUES (?, ?, ?)',
    [username, password, userRole]
  );

  return buildResponse(201, { message: 'User registered successfully' });
};
