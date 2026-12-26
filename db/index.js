const fs = require('fs/promises');
const path = require('path');
const { Pool, types } = require('pg');

types.setTypeParser(types.builtins.DATE, (value) => value);

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

pool.on('error', (err) => {
  console.log('Database connection lost:', err.message);
});

async function createTables() {
  const sql = await fs.readFile(path.join(__dirname, 'schema.sql'), 'utf8');
  await pool.query(sql);
}

module.exports = { pool, createTables };
