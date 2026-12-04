# AutoCare — jurnal de mentenanță auto

Aplicație React pentru afișarea și urmărirea intervențiilor de mentenanță auto.
Interfața este în acest director, iar prototipul static din etapele anterioare
este păstrat în `../mockup/`.

## Conținutul proiectului

- `src/App.jsx` definește rutele, iar paginile din `src/pages/` gestionează
  lista, detaliile, prezentarea și adresele inexistente.
- `src/components/` conține componentele reutilizabile pentru lista de
  intervenții, formular și layout-ul comun; stilurile lor sunt în CSS Modules.
- `src/api.js` centralizează cererile HTTP, inclusiv încărcarea unui singur
  element la `/maintenanceTasks/:id`.
- `src/index.css` păstrează variabilele și clasele comune.
- Datele Etapei 9 sunt păstrate în memorie în backend; se resetază la repornire.
- `tw.json` păstrează configurația folosită de verificarea automată.

## Rulare locală

Pornește comenzile în două terminale.

Terminalul 1 — backend Express:

```sh
cd backend
npm install
npm run dev
```

API-ul expune lista la <http://localhost:3001/maintenanceTasks>.

Terminalul 2 — aplicația React:

```sh
cd frontend
npm install
npm run dev
```

Deschide adresa Vite afișată în terminal (implicit
<http://localhost:5173>). Adresa API poate fi schimbată prin `VITE_API_URL`;
valoarea implicită este `http://localhost:3001`.

## Stadiul proiectului

- [x] Etapa 5: stare locală și evenimente
- [x] Etapa 6: încărcarea datelor dintr-un API mock
- [x] Etapa 7: formular, validare și operații persistente
- [x] Etapa 8: rutare, pagină de detaliu și stiluri modulare
- [x] Etapa 9: backend propriu Express și eliminarea json-server

## Etapa 6: date de la un API mock

La deschiderea paginii, aplicația cere datele din `db.json` prin `json-server`.
Interfața afișează starea de încărcare, lista după răspunsul reușit sau un
mesaj de eroare cu instrucțiunea de pornire a API-ului. Cererile HTTP sunt
centralizate în `src/api.js`, iar efectul React este curățat la demontarea
componentei.

La Etapa 6, bifarea și ștergerea erau doar locale; Etapa 7 adaugă salvarea lor
pe server, alături de formularul de creare.

| ID | Cerință | Verificare |
|---|---|---|
| S6-R1 | `npm run api` pornește API-ul cu datele din `db.json` | Deschide `http://localhost:3001/maintenanceTasks` |
| S6-R2 | Datele sunt încărcate de la API, nu hardcodate în `App.jsx` | Oprește și repornește API-ul |
| S6-R3 | Este afișat mesajul de încărcare | Pornește temporar API-ul cu `npx json-server --watch db.json --port 3001 --delay 4000` |
| S6-R4 | O eroare API este explicată utilizatorului | Oprește API-ul și reîncarcă pagina |
| S6-R5 | `fetch` este centralizat, iar URL-ul poate fi configurat | Verifică `src/api.js` și `.env.example` |
| S6-R6 | Etapa este documentată | Consultă `ai-log/etapa-06.md` |

## Etapa 7: formular și validare

Formularul controlat permite adăugarea unei intervenții cu titlu, descriere
opțională și categorie. Titlul este obligatoriu și are maximum 100 de
caractere. Datele sunt trimise către API înainte de actualizarea listei, iar
formularul se golește numai după salvarea reușită. Erorile sunt afișate lângă
formular; în timpul trimiterii, câmpurile și butonul sunt dezactivate.

Încărcarea, adăugarea, bifarea și ștergerea folosesc API-ul din
`frontend/src/api.js`. Bifarea trimite o cerere PATCH, ștergerea o cerere
DELETE, iar modificările rămân salvate în `frontend/db.json` și după reîncărcare.
Configurația folosită de verificarea automată se află în `tw.json` din rădăcina
repository-ului.

| ID | Cerință | Verificare |
|---|---|---|
| S7-R1 | Formular controlat pentru titlu, descriere și categorie | Scrie în câmpuri și verifică valorile |
| S7-R2 | Titlul gol nu este trimis și afișează eroare | Trimite formularul gol; verifică mesajul și fila Network |
| S7-R3 | O intervenție nouă este salvată și rămâne după refresh | Adaugă una, verifică `db.json`, reîncarcă pagina |
| S7-R4 | Bifarea și ștergerea sunt persistente | Bifează/șterge o intervenție și reîncarcă pagina |
| S7-R5 | Butonul este dezactivat cât timp se salvează; datele se șterg doar la succes | Pornește API-ul cu `--delay 3000`; apoi testează și cu API-ul oprit |
| S7-R6 | `tw.json` și atributele `data-testid` sunt prezente | Verifică formularul, cardurile, mesajele și selectorii în consolă |
| S7-R7 | README și jurnalul AI documentează etapa | Consultă această secțiune și `ai-log/etapa-07.md` |

Pentru testarea erorii de salvare, oprește API-ul, completează formularul și
trimite-l. Mesajul de eroare trebuie să apară, iar textul introdus să rămână
disponibil pentru o nouă încercare. Pentru a testa starea de trimitere, pornește
temporar API-ul cu întârziere:

```sh
npx json-server --watch db.json --port 3001 --delay 3000
```

## Etapa 8: rutare și pagină de detaliu

React Router oferă navigare fără reîncărcarea paginii, cu layout comun,
marcarea rutei active, pagina Despre și pagina 404. Lista rămâne la `/`, iar
detaliile sunt încărcate individual din API la `/maintenanceTasks/:id`.
Componenta de detaliu afișează starea, categoria, descrierea și ID-ul; un ID
inexistent afișează eroarea API cu link înapoi la listă.

Stilurile componentelor și paginilor sunt izolate în fișiere
`.module.css`; `src/index.css` conține numai tema, stilurile de bază și clasele
comune. Atributele `data-testid` din Etapa 7 sunt păstrate, iar titlul fiecărui
card folosește `data-testid="item-link"` pentru navigarea la detalii.

| ID | Cerință | Verificare |
|---|---|---|
| S8-R1 | Navigarea din antet schimbă pagina fără reîncărcare | Navighează între Intervenții și Despre; verifică fila Network |
| S8-R2 | Titlul cardului deschide detaliul elementului | Deschide un card și verifică `/maintenanceTasks/<id>` |
| S8-R3 | Detaliul se poate reîncărca, iar un ID necunoscut afișează eroare | Reîncarcă `/maintenanceTasks/1`, apoi deschide `/maintenanceTasks/999` |
| S8-R4 | O adresă necunoscută afișează pagina 404 a aplicației | Deschide `/ceva` și caută `data-testid="not-found"` |
| S8-R5 | Stilurile specifice sunt CSS Modules; cele comune sunt în `index.css` | Verifică `src/components/` și `src/pages/` |
| S8-R6 | Selectoarele din Etapele 7–8 și ruta bazată pe `tw.json` sunt păstrate | Verifică `data-testid` în pagină și resursa `maintenanceTasks` |
| S8-R7 | README și jurnalul AI documentează etapa | Consultă această secțiune și `../ai-log/etapa-08.md` |

Verificări de proiect:

```sh
npm run lint
npm run build
```

## Etapa 10: MariaDB și CRUD complet

Frontendul comunică acum cu backendul Express conectat la MariaDB.
`src/api.js` include funcția `fetchCategorii`, iar formularul primește lista
categoriilor și poate fi folosit atât pentru adăugare, cât și pentru editare.
Pagina de detalii permite modificarea, bifarea și ștergerea confirmată.

| ID | Cerință | Verificare |
|---|---|---|
| S10-R1 | Schema MariaDB conține trei tabele și chei străine | Verifică `../database/schema.sql` |
| S10-R2 | Datele persistă după repornirea serverului și containerului | Repornește Docker și Express |
| S10-R3 | Numele categoriei este afișat din JOIN | Verifică lista și detaliul |
| S10-R4 | Adăugarea, modificarea, bifarea și ștergerea funcționează | Testează din interfață |
| S10-R5 | Interogările nu sunt construite din valori client | Inspectează rutele backendului |
| S10-R6 | `.env` nu este inclus în Git | Verifică `.gitignore` |
| S10-R7 | Docker Compose pornește și resetează baza | Rulează `docker compose up -d` și `down -v` |
| S10-R8 | README și jurnalul Etapei 10 sunt complete | Consultă `../README.md` și `../ai-log/etapa-10.md` |

## Etapa 9: backend propriu cu Express

Backend-ul înlocuiește `json-server` și expune resursa
`maintenanceTasks` pe portul `3001`. Datele sunt păstrate momentan în memorie
în `backend/src/routes/maintenanceTasks.js` și se resetează la repornire.

Serverul oferă:

- `GET /maintenanceTasks` și `GET /maintenanceTasks/:id`;
- `POST /maintenanceTasks`;
- `PATCH /maintenanceTasks/:id`;
- `DELETE /maintenanceTasks/:id`;
- `GET /health`;
- validare pe server pentru `title`, `description`, `category` și `completed`;
- răspunsuri `400`, `404`, `204` și `500` conform contractului API.

Valorile fixe sunt sincronizate cu `frontend/src/constants.js`; câmpurile
necunoscute sunt ignorate. CORS permite implicit originea Vite
`http://localhost:5173` și poate fi configurat prin `CORS_ORIGIN`.

| ID | Cerință | Unde se verifică |
|---|---|---|
| S9-R1 | Backend-ul pornește pe portul 3001 | `backend/package.json`, `backend/src/server.js` |
| S9-R2 | Cele cinci rute REST răspund cu codurile corecte | `backend/src/routes/maintenanceTasks.js` |
| S9-R3 | Datele invalide returnează 400 cu `{ "error": "..." }` | `backend/src/validation.js` |
| S9-R4 | Frontendul funcționează fără json-server | `frontend/src/api.js`, `frontend/package.json` |
| S9-R5 | Răspunsurile permit cereri din originile Vite | `backend/src/app.js` |
| S9-R6 | README-ul și jurnalul Etapei 9 sunt complete | `../README.md`, `../ai-log/etapa-09.md` |

## Verificare cu curl

Într-un terminal pornește backend-ul, iar în altul testează rutele:

```sh
curl -i http://localhost:3001/health
curl -i http://localhost:3001/maintenanceTasks
curl -i -X POST http://localhost:3001/maintenanceTasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Intervenție de test","description":"Intervenție de test","category":"Filtre","completed":false}'
curl -i -X PATCH http://localhost:3001/maintenanceTasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
curl -i -X DELETE http://localhost:3001/maintenanceTasks/1
curl -i -X POST http://localhost:3001/maintenanceTasks \
  -H "Content-Type: application/json" \
  -d '{}'
```
