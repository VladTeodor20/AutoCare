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

Terminalul 1:

```sh
cd backend
npm install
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
- [ ] Stage 10: MariaDB and full persistence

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
