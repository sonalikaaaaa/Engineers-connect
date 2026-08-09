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
  const engineerId = event.pathParameters.id;
  const updates = JSON.parse(event.body);

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  const fields = [];
  const values = [];

  if (updates.name) {
    fields.push('Name = ?');
    values.push(updates.name);
  }
  if (updates.skill) {
    fields.push('Skill = ?');
    values.push(updates.skill);
  }
  if (updates.location) {
    fields.push('Location = ?');
    values.push(updates.location);
  }

  if (fields.length === 0) {
    return buildResponse(400, { message: 'No fields provided for update' });
  }

  values.push(engineerId);

  const sql = `UPDATE Engineers SET ${fields.join(', ')} WHERE EngineerID = ?`;

  await connection.execute(sql, values);

  return buildResponse(200, { message: 'Engineer updated successfully' });
};
*/
/*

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

  let connection;
  try {
    const engineerId = event.pathParameters?.id;
    if (!engineerId) {
      console.error('❌ Missing path parameter "id"');
      return buildResponse(400, { message: 'Missing engineer ID in URL path' });
    }
    console.log(`🔎 Engineer ID: ${engineerId}`);

    let updates;
    try {
      updates = JSON.parse(event.body);
      console.log('📦 Parsed request body:', updates);
    } catch (parseErr) {
      console.error('❌ Failed to parse request body:', parseErr);
      return buildResponse(400, { message: 'Invalid JSON in request body' });
    }

    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });
    console.log('✅ Connected to database');

    const fields = [];
    const values = [];

    if (updates.name) {
      fields.push('Name = ?');
      values.push(updates.name);
    }
    if (updates.skill) {
      fields.push('Skill = ?');
      values.push(updates.skill);
    }
    if (updates.location) {
      fields.push('Location = ?');
      values.push(updates.location);
    }

    if (fields.length === 0) {
      console.log('⚠️ No fields provided for update');
      return buildResponse(400, { message: 'No fields provided for update' });
    }

    values.push(engineerId);
    const sql = `UPDATE Engineers SET ${fields.join(', ')} WHERE EngineerID = ?`;
    console.log('📄 Executing SQL:', sql, 'with values:', values);

    const [result] = await connection.execute(sql, values);
    console.log('✅ SQL execution result:', result);

    return buildResponse(200, { message: 'Engineer updated successfully' });
  } catch (err) {
    console.error('❌ Lambda error:', err);
    return buildResponse(500, { message: 'Internal server error' });
  } finally {
    if (connection) {
      try {
        await connection.end();
        console.log('🔌 Database connection closed');
      } catch (closeErr) {
        console.error('❗ Error closing connection:', closeErr);
      }
    }
  }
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

  const engineerId = event.pathParameters?.id;
  if (!engineerId) {
    return buildResponse(400, { message: 'Engineer ID is required in the path' });
  }

  const { name, skill, location, latitude, longitude } = JSON.parse(event.body || '{}');

  if (!name || !skill || !location) {
    return buildResponse(400, { message: 'All fields (name, skill, location) are required for update' });
  }

  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    await connection.execute('CALL update_engineer_by_id(?, ?, ?, ?, ?, ?)', [
      engineerId,
      name,
      skill,
      location,
      latitude,
      longitude,
    ]);

    return buildResponse(200, { message: 'Engineer updated successfully' });
  } catch (err) {
    console.error('❌ Error updating engineer:', err);
    return buildResponse(500, { message: 'Internal server error' });
  } finally {
    if (connection) await connection.end();
  }
};
