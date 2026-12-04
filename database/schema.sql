SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS autocare
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE autocare;

DROP TABLE IF EXISTS maintenance_tasks;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE maintenance_tasks (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  title VARCHAR(100) NOT NULL,
  description VARCHAR(1000) NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_maintenance_tasks_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_maintenance_tasks_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_maintenance_tasks_user (user_id)
);

INSERT INTO categorii (nume) VALUES
  ('Motor'),
  ('Frâne'),
  ('Anvelope'),
  ('Filtre'),
  ('Electric');

INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Utilizator Demo', 'demo@autocare.local', 'not-set-until-s11');

INSERT INTO maintenance_tasks
  (user_id, categorie_id, title, description, completed)
VALUES
  (1, 1, 'Schimb ulei motor', 'Înlocuirea uleiului și a filtrului de ulei', FALSE),
  (1, 2, 'Verificare frâne', 'Verificarea plăcuțelor și discurilor de frână', TRUE),
  (1, 3, 'Verificare anvelope', 'Verificarea presiunii și a uzurii anvelopelor', FALSE),
  (1, 4, 'Schimb filtru aer', 'Înlocuirea filtrului de aer al motorului', FALSE),
  (1, 5, 'Verificare baterie', 'Verificarea stării bateriei și a încărcării', TRUE);
