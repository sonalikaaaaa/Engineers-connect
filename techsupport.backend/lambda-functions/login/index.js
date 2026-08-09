const mysql = require('mysql2/promise');
const jwt = require('jsonwebtoken');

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
  const { username, password } = JSON.parse(event.body);

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  const [rows] = await connection.execute(
    'SELECT * FROM Users WHERE Username = ? AND PasswordHash = ?',
    [username, password]
  );

  if (rows.length === 0) {
    return buildResponse(401, { message: 'Invalid credentials' });
  }

  const user = rows[0];
  const token = jwt.sign(
    { user: username, role: user.Role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  return buildResponse(200, { token });
};
