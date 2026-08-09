/*const mysql = require('mysql2/promise');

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
  const { name, skill, location } = JSON.parse(event.body);

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  await connection.execute(
    'INSERT INTO Engineers (name, skill, location) VALUES (?, ?, ?)',
    [name, skill, location]
  );

  return buildResponse(200, { message: 'Engineer added successfully' });
};
*/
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
  console.log('🟢 Lambda invoked with event:', JSON.stringify(event));

  const { name, skill, location, latitude, longitude } = JSON.parse(event.body || '{}');

  if (!name || !skill || !location || latitude == null || longitude == null) {
    return buildResponse(400, { message: 'Missing required fields: name, skill, location, latitude, longitude' });
  }

  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    await connection.execute('CALL add_to_engineers(?, ?, ?, ?, ?)', [
      name,
      skill,
      location,
      latitude,
      longitude,
    ]);

    return buildResponse(200, { message: 'Engineer added successfully' });
  } catch (err) {
    console.error('❌ Error adding engineer:', err);
    return buildResponse(500, { message: 'Internal server error' });
  } finally {
    if (connection) await connection.end();
  }
};
