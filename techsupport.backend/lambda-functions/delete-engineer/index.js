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
  const engineerId = event.pathParameters.id;

  if (!engineerId) {
    return buildResponse(400, { message: 'Engineer ID is required in the path' });
  }

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    await connection.execute('CALL delete_engineer_by_id(?)', [engineerId]);
    return buildResponse(200, { message: 'Engineer deleted successfully' });
  } catch (err) {
    console.error('Error deleting engineer:', err);
    return buildResponse(500, { message: 'Internal server error' });
  } finally {
    await connection.end();
  }
};
