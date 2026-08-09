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

  const lat = parseFloat(event.queryStringParameters?.lat);
  const lng = parseFloat(event.queryStringParameters?.lng);
  const radius = parseFloat(event.queryStringParameters?.radius);

  if (isNaN(lat) || isNaN(lng) || isNaN(radius)) {
    console.error('❌ Invalid or missing lat/lng/radius');
    return buildResponse(400, { message: 'lat, lng, and radius query parameters are required and must be numbers' });
  }

  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    const sql = `
      SELECT *, (
        3959 * acos(
          cos(radians(?)) * cos(radians(latitude)) *
          cos(radians(longitude) - radians(?)) +
          sin(radians(?)) * sin(radians(latitude))
        )
      ) AS distance
      FROM Engineers
      HAVING distance <= ?
      ORDER BY distance ASC
    `;

    const [rows] = await connection.execute(sql, [lat, lng, lat, radius]);

    console.log(`✅ Found ${rows.length} engineers nearby`);

    return buildResponse(200, rows);
  } catch (err) {
    console.error('❌ Error executing query:', err);
    return buildResponse(500, { message: 'Internal server error' });
  } finally {
    if (connection) await connection.end();
  }
};
