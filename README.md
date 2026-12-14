# AutoCare

AutoCare este o aplicație React pentru organizarea intervențiilor de mentenanță
auto. Frontendul este în `frontend/`, iar API-ul propriu Express este în
`backend/`.

## Structura proiectului

- `frontend/` — React, Vite, React Router și CSS Modules;
- `backend/` — Node.js, Express 5, validare server și CORS;
- `ai-log/` — jurnalul etapelor;
- `mockup/` — prototipul static al proiectului;
- `tw.json` — configurația resursei folosite de verificarea automată.

## Stage 9: own backend

`json-server` a fost înlocuit cu un server Express. API-ul expune resursa
`maintenanceTasks`, validă datele primite și permite operațiile GET listă, GET
detaliu, POST, PATCH și DELETE.

Datele sunt păstrate în memorie și se resetează la repornire.

## How to run

Pornește baza de date din rădăcină:

```sh
cp .env.example .env
docker compose up -d
```

Terminalul 1:

```sh
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend-ul rulează pe `http://localhost:3001`.

Terminalul 2:

```sh
cd frontend
npm install
npm run dev
```

Frontendul rulează în mod implicit pe `http://localhost:5173`.

## Status

- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose

## Etapa 9 — verificare

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S9-R1 | API-ul pornește pe portul 3001 | `backend/package.json`, `backend/src/server.js` | Rulează `npm run dev` în `backend/`, deschide `/health` |
| S9-R2 | Cele cinci rute răspund cu codurile corecte | `backend/src/routes/maintenanceTasks.js` | Rulează comenzile curl din README-ul frontendului |
| S9-R3 | Date invalide returnează 400 cu un mesaj clar | `backend/src/validation.js` | Trimite titlu gol sau obiect gol |
| S9-R4 | React funcționează fără json-server | `frontend/src/api.js`, `frontend/package.json` | Nu porni mockul; folosește numai backend-ul |
| S9-R5 | Nu apar erori CORS în browser | `backend/src/app.js` | Deschide aplicația pe originea permisă |
| S9-R6 | README-ul și jurnalul Etapei 9 sunt complete | `ai-log/etapa-09.md` | Citiți documentația |

## Verificare frontend

```sh
cd frontend
npm run lint
npm run build
```

## Stage 10: MariaDB and full CRUD

MariaDB rulează în Docker și păstrează datele într-un volum. Schema conține
tabelele `users`, `categorii` și `maintenance_tasks`, chei primare și chei
străine. Backendul folosește un pool `mysql2`, interogări parametrizate și
un `LEFT JOIN` pentru a include numele categoriei.

Lista și pagina de detalii pot adăuga, modifica, bifa și șterge
intervenții. Formularul foloseste categoriile primite de la
`GET /categorii`, iar modificarea se salvează prin `PATCH`.

| ID | Requirement | Where | How to check |
|---|---|---|---|
| S10-R1 | Three tables with primary and foreign keys | `database/schema.sql` | Inspectează tabelele și `information_schema` |
| S10-R2 | Data survives server and container restart | `docker-compose.yml` | Adaugă date, repornește, reîncarcă |
| S10-R3 | List shows category via JOIN | `backend/src/routes/maintenanceTasks.js` | Verifică câmpul `category` |
| S10-R4 | Add, edit, toggle and delete from UI | `frontend/src/pages/MaintenanceDetailPage.jsx` | Testează fiecare operație |
| S10-R5 | No SQL built from client values | `backend/src/routes/maintenanceTasks.js` | Interogările folosesc `?` și valori separat |
| S10-R6 | `.env` is ignored and app user is not root | `.gitignore`, `backend/.env.example` | Verifică lista Git |
| S10-R7 | Compose starts and reset works | `docker-compose.yml` | Folosește `up -d` și `down -v` |
| S10-R8 | README and AI log document Stage 10 | `ai-log/etapa-10.md` | Citește documentația |

Comenzi utile:

```sh
docker compose ps
docker compose logs -f db
docker compose down
docker compose down -v
docker compose up -d
```

## Stage 11: authentication with JWT

The API supports account registration and login with bcrypt-hashed passwords
and signed JWTs. The `maintenanceTasks` routes require a valid Bearer token,
and every list/read/create/update/delete operation scopes data to the user ID
from that token. The frontend provides registration, login, protected routes,
session restoration after refresh, and logout.

Set a private `JWT_SECRET` of at least 32 characters in `backend/.env`; never
use the public example value from `backend/.env.example`. The database init
scripts create five AutoCare demo accounts with distinct maintenance records.
Their passwords are distributed separately rather than committed to the repo.
For an existing Docker volume, apply the account seed without deleting the
volume:

```sh
docker compose up -d
docker compose exec db mariadb -u autocare -p autocare
# At the MariaDB prompt, enter the database password from .env, then run:
SOURCE /docker-entrypoint-initdb.d/02-seed-auth.sql;
```

| ID | Requirement | Where | How to check |
|---|---|---|---|
| S11-R1 | Registration stores only a bcrypt hash | `backend/src/routes/auth.js`, `database/seed-auth.sql` | Register, then inspect `users.parola_hash` |
| S11-R2 | Invalid login returns the same 401 message | `backend/src/routes/auth.js` | Try a wrong password and an unknown email |
| S11-R3 | Maintenance routes reject missing/invalid tokens | `backend/src/app.js`, `backend/src/middleware/auth.js` | Request `/maintenanceTasks` without a token |
| S11-R4 | Each user sees only their own maintenance records | `backend/src/routes/maintenanceTasks.js` | Log in with two different demo accounts |
| S11-R5 | Other users' records return 404 on read/update/delete | `backend/src/routes/maintenanceTasks.js` | Try another user's record ID |
| S11-R6 | User ID comes only from the verified token | `backend/src/routes/maintenanceTasks.js` | Search for `DEMO_USER_ID` and client-supplied `user_id` |
| S11-R7 | Refresh restores a session; logout clears it | `frontend/src/auth/AuthContext.jsx`, `frontend/src/components/Layout.jsx` | Refresh after login, then log out |
| S11-R8 | Stage 11 implementation and AI log are documented | `README.md`, `ai-log/etapa-11.md` | Read the section and journal |

Frontend checks:

```sh
cd frontend
npm run lint
npm run build
```
