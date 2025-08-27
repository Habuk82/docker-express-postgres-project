-- Initialize a todos table
CREATE TABLE IF NOT EXISTS todos (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  done BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Seed
INSERT INTO todos (title, done)
VALUES ('Belajar Docker dasar', false),
       ('Coba build image & run container', false),
       ('Jalankan docker-compose', false)
ON CONFLICT DO NOTHING;
