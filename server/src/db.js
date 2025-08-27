import pkg from 'pg';
const { Pool } = pkg;

// Prefer a single DATABASE_URL if provided (e.g., for Vercel/Neon).
const {
  DATABASE_URL,
  POSTGRES_USER = 'app',
  POSTGRES_PASSWORD = 'secret',
  POSTGRES_DB = 'appdb',
  POSTGRES_HOST = 'localhost',
  POSTGRES_PORT = 5432
} = process.env;

const connectionString = DATABASE_URL
  ? DATABASE_URL
  : `postgres://${POSTGRES_USER}:${POSTGRES_PASSWORD}@${POSTGRES_HOST}:${POSTGRES_PORT}/${POSTGRES_DB}`;

export const pool = new Pool({
  connectionString,
  // On cloud providers like Neon, SSL is usually required:
  ssl: DATABASE_URL ? { rejectUnauthorized: false } : false
});

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS todos (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      done BOOLEAN NOT NULL DEFAULT false,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);
}
