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
- [ ] Stage 11: authentication with JWT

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
