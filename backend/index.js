const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: 'localhost',
  port: 5433,
  user: 'admin',
  password: 'password',
  database: 'clickdb',
});

async function init() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS clicks (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      total INTEGER NOT NULL DEFAULT 0
    );
    INSERT INTO clicks (id, total) VALUES (1, 0) ON CONFLICT DO NOTHING;
  `);
  console.log('Database ready');
}

app.get('/api/clicks', async (req, res) => {
  const { rows } = await pool.query('SELECT total FROM clicks WHERE id = 1');
  res.json({ total: rows[0].total });
});

app.post('/api/clicks', async (req, res) => {
  const { rows } = await pool.query(
    'UPDATE clicks SET total = total + 1 WHERE id = 1 RETURNING total'
  );
  res.json({ total: rows[0].total });
});

app.post('/api/clicks/reset', async (req, res) => {
  await pool.query('UPDATE clicks SET total = 0 WHERE id = 1');
  res.json({ total: 0 });
});

init().then(() => {
  app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
});
