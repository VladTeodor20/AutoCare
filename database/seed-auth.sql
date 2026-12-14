SET NAMES utf8mb4;
USE autocare;

UPDATE users
SET nume = 'Ana Popescu',
    email = 'autocare1@autocare.local',
    parola_hash = '$2b$10$64Nxuq8BGAGrsn0D027w7urotNNst2z6PFK8cLafmUT/WetZhqNXK'
WHERE id = 1
  AND email = 'demo@autocare.local'
  AND parola_hash = 'not-set-until-s11';

INSERT IGNORE INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Popescu', 'autocare1@autocare.local', '$2b$10$64Nxuq8BGAGrsn0D027w7urotNNst2z6PFK8cLafmUT/WetZhqNXK'),
  (2, 'Mihai Ionescu', 'autocare2@autocare.local', '$2b$10$EfPA/tag8uNB31q3SnnQ5OYdl1HOurROQ.dblc.9FXWKsIQtOqnPm'),
  (3, 'Elena Dumitru', 'autocare3@autocare.local', '$2b$10$vxoXSszK4YlXBMIr55dDEOP2FtEwEAXwlvveLaBOndwer9hWhtH8e'),
  (4, 'Andrei Stan', 'autocare4@autocare.local', '$2b$10$yA8Jss221SBc7NDFUo3i8.sP2HLmfr88kx1aP.04lb4y3Cwc1C0ya'),
  (5, 'Ioana Marinescu', 'autocare5@autocare.local', '$2b$10$BXa8yOkOsMPqOIuAB83TxOZRCQ8jPHC1WOSqRb2iYIHuW.Vpi4XEu');

INSERT INTO maintenance_tasks
  (user_id, categorie_id, title, description, completed)
SELECT users.id, 1, 'Verificare lichide', 'Verificarea lichidelor pentru mentenanță preventivă', FALSE
FROM users
WHERE users.email = 'autocare1@autocare.local'
  AND NOT EXISTS (
    SELECT 1 FROM maintenance_tasks
    WHERE user_id = users.id AND title = 'Verificare lichide'
  );

INSERT INTO maintenance_tasks
  (user_id, categorie_id, title, description, completed)
SELECT users.id, 2, 'Control plăcuțe de frână', 'Programare pentru verificarea sistemului de frânare', FALSE
FROM users
WHERE users.email = 'autocare2@autocare.local'
  AND NOT EXISTS (
    SELECT 1 FROM maintenance_tasks
    WHERE user_id = users.id AND title = 'Control plăcuțe de frână'
  );

INSERT INTO maintenance_tasks
  (user_id, categorie_id, title, description, completed)
SELECT users.id, 3, 'Rotire anvelope', 'Rotirea anvelopelor pentru uzură uniformă', FALSE
FROM users
WHERE users.email = 'autocare3@autocare.local'
  AND NOT EXISTS (
    SELECT 1 FROM maintenance_tasks
    WHERE user_id = users.id AND title = 'Rotire anvelope'
  );

INSERT INTO maintenance_tasks
  (user_id, categorie_id, title, description, completed)
SELECT users.id, 4, 'Înlocuire filtru habitaclu', 'Înlocuirea filtrului de polen și praf', FALSE
FROM users
WHERE users.email = 'autocare4@autocare.local'
  AND NOT EXISTS (
    SELECT 1 FROM maintenance_tasks
    WHERE user_id = users.id AND title = 'Înlocuire filtru habitaclu'
  );

INSERT INTO maintenance_tasks
  (user_id, categorie_id, title, description, completed)
SELECT users.id, 5, 'Testare baterie', 'Verificarea bateriei și a alternatorului', FALSE
FROM users
WHERE users.email = 'autocare5@autocare.local'
  AND NOT EXISTS (
    SELECT 1 FROM maintenance_tasks
    WHERE user_id = users.id AND title = 'Testare baterie'
  );
