const express = require('express');
const { Pool } = require('pg');
const VERSION = 'v1.1.0';
const app = express();
app.use(express.json());
const pool = new Pool({
  host: process.env.DB_HOST, port: 5432,
  user: process.env.DB_USER, password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});
app.get('/healthz', (req, res) => res.send('ok'));
app.get('/api/products', async (req, res) => {
  const r = await pool.query('SELECT * FROM products ORDER BY id');
  res.json({ version: VERSION, products: r.rows });
});
app.post('/api/products', async (req, res) => {
  const { name, price } = req.body;
  const r = await pool.query('INSERT INTO products(name, price) VALUES($1,$2) RETURNING *', [name, price]);
  res.status(201).json(r.rows[0]);
});
pool.query('CREATE TABLE IF NOT EXISTS products (id SERIAL PRIMARY KEY, name TEXT NOT NULL, price NUMERIC NOT NULL)')
  .then(() => app.listen(3000, () => console.log('api lista')))
  .catch(e => { console.error(e); process.exit(1); });
