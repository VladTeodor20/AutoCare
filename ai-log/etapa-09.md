# Jurnal AI - Etapa 9

## Proiect

AutoCare — aplicație React pentru organizarea intervențiilor de mentenanță
auto.

## Obiectivul etapei

Înlocuirea `json-server` cu un backend Node.js și Express, implementarea celor
cinci operații REST pentru resursa `maintenanceTasks`, validarea datelor pe
server, codurile HTTP corecte, CORS și tratarea centralizată a erorilor.

## Adaptarea cerințelor la proiect

- Resursa este în continuare `maintenanceTasks`, conform `tw.json`.
- Câmpurile sunt `title`, `description`, `category` și `completed`.
- Categoriile acceptate sunt cele din `frontend/src/constants.js`: Motor,
  Frâne, Anvelope, Filtre și Electric.
- Titlul este obligatoriu și limitat la 100 de caractere.
- Elementul creat primește implicit `completed: false`; câmpurile trimise în
  plus sunt ignorate.
- Mesajele de eroare folosite de API sunt în forma `{ "error": "..." }`.
- Datele sunt stocate temporar în memorie și se resetează la repornire.

## Implementare

1. S-a creat un proiect separat `backend/`, cu Express 5, CORS și scripturile
   `start` și `dev`.
2. `app.js` configurează JSON, CORS, `/health`, prefixul
   `/maintenanceTasks`, ruta 404 și middleware-ul central pentru erori.
3. `server.js` pornește aplicația pe portul `3001`.
4. `routes/maintenanceTasks.js` implementează GET pentru listă, GET pentru
   detaliu, POST, PATCH și DELETE.
5. `validation.js` validează câmpurile cunoscute, id-ul numeric pozitiv,
   categoriile fixe și starea booleană.
6. Frontendul păstrează resursa și componentele existente; numai `api.js`
   citește acum mesajul `body.error` trimis de backend.
7. `db.json`, scriptul `api` și dependența `json-server` au fost eliminate din
   frontend, iar lockfile-ul va fi regenerat.
8. README-ul principal și README-ul frontendului documentează rularea și
   verificarea Etapei 9.

## Verificare

Backend-ul trebuie pornit în `backend/`:

```sh
npm install
npm run dev
```

Frontendul se pornește în paralel:

```sh
cd frontend
npm install
npm run dev
```

Verificări automate recomandate:

- `/health` răspunde cu `200`;
- lista, detaliul și operațiile CRUD returnează codurile cerute;
- POST cu un obiect gol sau cu titlu gol returnează `400`;
- GET pentru un id inexistent returnează `404`;
- DELETE reușit returnează `204`;
- frontendul poate lucra numai cu backend-ul Express.

Se rulează în frontend `npm run lint` și `npm run build`.

## Jurnalul contribuției AI

Asistentul a analizat ghidul Etapei 9, a adaptat resursa și câmpurile la
modelul existent AutoCare, a implementat backend-ul Express, a conectat
mesajele de eroare în frontend și a redactat documentația Etapei 9.
