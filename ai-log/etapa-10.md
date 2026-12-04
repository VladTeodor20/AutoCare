# Jurnal AI - Etapa 10

## Proiect

AutoCare — aplicație React pentru organizarea intervențiilor de mentenanță
auto.

## Obiectivul etapei

Migrarea datelor din memoria backendului într-o bază MariaDB, rulată în Docker,
implementarea CRUD complet și adăugarea modificării din pagina de detalii.

## Adaptarea cerințelor la proiect

- Entitatea este `maintenance_tasks`, nu tabela `tasks` generică.
- Câmpurile sunt `title`, `description`, `categorie_id` și `completed`.
- Tabela secundară este `categorii`, cu valorile Motor, Frâne, Anvelope,
  Filtre și Electric.
- Ruta categoriilor este `/categorii`.
- Resursa principală rămâne `/maintenanceTasks`.
- Utilizatorul demo are ID-ul 1; autentificarea este păstrată pentru Etapa 11.

## Implementare

1. `docker-compose.yml` pornește MariaDB 11.4 într-un container și păstrează
   datele în volumul `db_data`.
2. `database/schema.sql` creează `users`, `categorii` și `maintenance_tasks`,
   cu chei primare, chei străine și reguli `CASCADE`/`SET NULL`.
3. Backendul folosește `mysql2/promise` și un pool de conexiuni.
4. `server.js` încarcă variabilele din `backend/.env` și verifică legătura cu
   baza înainte de pornirea API-ului.
5. Rutele CRUD folosesc interogări parametrizate și un `LEFT JOIN` pentru
   câmpul `category`.
6. `/categorii` furnizează selectului din formular lista de categorii.
7. Formularul `TaskForm` este refolosit pentru adăugare și editare.
8. Pagina de detalii permite salvarea modificărilor și ștergerea confirmată.
9. Datele și parola aplicației sunt separate în fișiere `.env` ignorate de Git.

## Verificare

```sh
cp .env.example .env
docker compose up -d
cd backend
cp .env.example .env
npm install
npm start
```

În al doilea terminal:

```sh
cd frontend
npm install
npm run dev
```

Au fost verificate legătura MariaDB, lista categoriilor, CRUD-ul, validarea
unei chei străine inexistente și conservarea datelor după repornirea
backendului. În frontend au fost rulate `npm run lint` și `npm run build`.

## Jurnalul contribuției AI

Asistentul a analizat ghidul Etapei 10, a adaptat schema și câmpurile la
AutoCare, a configurat MariaDB în Docker, a înlocuit datele din memorie cu
interogări SQL parametrizate și a implementat editarea din pagina de detalii.
