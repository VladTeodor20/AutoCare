# Jurnal AI - Etapa 11

## Proiect

AutoCare — aplicație React pentru organizarea intervențiilor de mentenanță
auto.

## Obiectivul etapei

Adăugarea înregistrării, autentificării și ieșirii din cont, cu parole hash-uite,
token-uri JWT, rute protejate și date separate pentru fiecare utilizator.

## Adaptarea cerințelor la proiect

- Resursa protejată este `maintenanceTasks`, nu ruta generică `/tasks`.
- ID-ul proprietarului este luat exclusiv din `req.user.id`, stabilit de
  middleware-ul JWT.
- Categoriile rămân publice, deoarece nu conțin date ale utilizatorilor.
- Conturile demo sunt definite în `database/seed-auth.sql`; parolele nu sunt
  păstrate în clar în repository.

## Implementare

1. Backendul folosește `bcryptjs` și `jsonwebtoken`; pornirea este refuzată dacă
   `JWT_SECRET` lipsește sau are sub 32 de caractere.
2. `POST /auth/register`, `POST /auth/login` și `GET /auth/me` gestionează
   conturile și sesiunile fără a returna hash-ul parolei.
3. Middleware-ul `requireAuth` verifică Bearer JWT pentru toate operațiile
   asupra intervențiilor.
4. Interogările listă, detaliu, creare, editare și ștergere folosesc ID-ul
   utilizatorului din token; ID-urile altor utilizatori rămân 404.
5. Frontendul păstrează token-ul local, îl trimite automat, restaurează
   sesiunea la reîncărcare și oferă pagini de login/înregistrare și logout.
6. `database/schema.sql` nu mai șterge tabelele existente; scriptul separat de
   conturi poate fi aplicat și unei baze deja inițializate.

## Verificare

- `npm run lint` și `npm run build` au trecut în `frontend/`.
- Testele HTTP au confirmat login pentru toate cele cinci conturi, 401 fără/cu
  token invalid, același mesaj pentru date de login greșite și liste izolate.
- Citirea, modificarea și ștergerea intervenției altui utilizator răspund 404;
  un `user_id` trimis la creare nu schimbă proprietarul.
- Înregistrarea, respingerea emailului duplicat și validarea datelor au fost
  verificate; hash-urile din baza de date sunt bcrypt și nu apar în răspunsuri.
- `docker compose config --quiet` și `git diff --check` au trecut.
- Testul în browser a confirmat înregistrarea și autentificarea din formulare,
  păstrarea sesiunii după refresh, lista separată a contului nou și logout-ul.
