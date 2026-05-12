# CinemaHub - Οδηγίες Εγκατάστασης

Το παρόν αρχείο περιγράφει τα βήματα που χρειάζεται να ακολουθήσει ένας προγραμματιστής για να τρέξει το CinemaHub τοπικά στον υπολογιστή του.

Η εφαρμογή αποτελείται από:

- Backend: Spring Boot
- Frontend: React + Vite
- Υποστηρικτικές υπηρεσίες: PostgreSQL, Redis, MinIO

## Προαπαιτούμενα

Πριν την εκτέλεση της εφαρμογής πρέπει να υπάρχουν εγκατεστημένα:

- Java 21
- Docker και Docker Compose
- Node.js
- pnpm

Για εγκατάσταση του `pnpm`:

```bash
npm install -g pnpm
```

## 1. Άνοιγμα του project

Κατεβάζουμε ή κάνουμε clone το project και μεταφερόμαστε στον βασικό φάκελο:

```bash
cd CinemaHub
```

Όλες οι παρακάτω εντολές θεωρούν ότι ξεκινάμε από τη ρίζα του project.

## 2. Backend environment file

Στον φάκελο `backend` πρέπει να υπάρχει αρχείο `.env`.

Δημιουργούμε ή ελέγχουμε το αρχείο:

```bash
backend/.env
```

Περιεχόμενο:

```env
# Database
DB_USER=postgres
DB_PASS=postgres
DB_HOST=localhost
DB_NAME=cinemahub

# JWT
JWT_REFRESH_SECRET=mBMSp0b305Ei/Z228Kry2NEfPVxxcSo+AjbQz4VOX3U=
JWT_REFRESH_EXPIRES_IN=604800000

JWT_ACCESS_SECRET=MwM9oZFL2ATTGYQeMYfZpdt/L4G0drTryrQLIvsxKlY=
JWT_ACCESS_EXPIRES_IN=900000

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Minio
MINIO_URL=http://localhost:9000
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin
MINIO_BUCKET=movies
MINIO_PUBLIC_URL=http://localhost:9000
```

## 3. Εκκίνηση PostgreSQL, Redis και MinIO

Οι υπηρεσίες τρέχουν μέσω Docker Compose. Το backend περιέχει `Makefile`, οπότε η εκκίνηση γίνεται με μία εντολή.

Από τη ρίζα του project:

```bash
cd backend
make docker-up
```

Οι υπηρεσίες που ξεκινούν είναι:

- PostgreSQL στο `localhost:5432`
- Redis στο `localhost:6379`
- MinIO API στο `localhost:9000`
- MinIO Console στο `localhost:9001`

Το Docker Compose περιλαμβάνει και `minio-init` service, το οποίο δημιουργεί αυτόματα το bucket `movies` και το κάνει public. Η διαδικασία είναι ασφαλής να ξανατρέξει, γιατί δεν σβήνει υπάρχοντα αρχεία.

Για να ελέγξουμε ότι τα containers τρέχουν:

```bash
docker compose -f docker/docker-compose.yml ps
```

## 4. Ρύθμιση MinIO bucket

Κανονικά δεν χρειάζεται χειροκίνητη ρύθμιση, γιατί γίνεται αυτόματα από το `minio-init` service.

Αν για οποιονδήποτε λόγο χρειαστεί να γίνει χειροκίνητα, οι εντολές είναι:

Για χειροκίνητη εκτέλεση χρειάζεται το MinIO Client (`mc`). Σε macOS μπορεί να εγκατασταθεί με:

```bash
brew install minio/stable/mc
```

Από οποιονδήποτε φάκελο:

```bash
mc alias set local http://localhost:9000 minioadmin minioadmin
mc mb --ignore-existing local/movies
mc anonymous set public local/movies
```

Το bucket `movies` χρησιμοποιείται για την αποθήκευση και εμφάνιση των poster των ταινιών. Οι παραπάνω εντολές δεν διαγράφουν υπάρχοντα αρχεία.

Προαιρετικά, μπορούμε να ανοίξουμε και το MinIO Console:

```text
http://localhost:9001
```

Στοιχεία σύνδεσης:

```text
Username: minioadmin
Password: minioadmin
```

## 5. Εκκίνηση Backend

Μεταφερόμαστε στον φάκελο του backend:

```bash
cd backend
```

Τρέχουμε την εφαρμογή:

```bash
make run
```

Σε Windows:

```bash
gradlew.bat bootRun
```

Εναλλακτικά, μπορεί να τρέξει από IntelliJ IDEA ανοίγοντας το Spring Boot project και εκτελώντας την εφαρμογή.

Το backend τρέχει στο:

```text
http://localhost:8080
```

Όλα τα backend endpoints έχουν prefix:

```text
/api
```

Παράδειγμα:

```text
http://localhost:8080/api/screenings
```

Κατά την εκκίνηση, το Flyway εκτελεί αυτόματα τα database migrations.

## 6. Frontend environment file

Στον φάκελο `frontend` πρέπει να υπάρχει αρχείο `.env`.

Δημιουργούμε ή ελέγχουμε το αρχείο:

```bash
frontend/.env
```

Περιεχόμενο:

```env
VITE_API_BASE_URL=/api
```

Το Vite κάνει proxy τα requests που ξεκινούν από `/api` προς:

```text
http://localhost:8080
```

## 7. Εγκατάσταση και εκκίνηση Frontend

Από τη ρίζα του project:

```bash
cd frontend
pnpm install
pnpm dev
```

Το frontend τρέχει στο:

```text
http://localhost:5173
```

Ανοίγουμε τον browser στη διεύθυνση:

```text
http://localhost:5173
```

## 8. Σειρά εκτέλεσης

Συνοπτικά, η σωστή σειρά είναι η παρακάτω.

Οι εντολές για backend και frontend τρέχουν σε διαφορετικά terminals, επειδή και οι δύο servers μένουν ανοιχτοί.

1. Εκκίνηση PostgreSQL, Redis και MinIO:

```bash
cd backend
make docker-up
```

2. Εκκίνηση backend:

```bash
make run
```

3. Εκκίνηση frontend:

Ανοίγουμε νέο terminal στη ρίζα του project και τρέχουμε:

```bash
cd frontend
pnpm install
pnpm dev
```

4. Άνοιγμα εφαρμογής:

```text
http://localhost:5173
```

## 9. Χρήστες

Η εφαρμογή δημιουργεί αυτόματα δύο προεπιλεγμένους χρήστες κατά την πρώτη εκκίνηση:

### Cashier

- **Username:** `cashier`
- **Password:** `password`
- **Role:** CASHIER

### Admin

- **Username:** `admin`
- **Password:** `password`
- **Role:** ADMIN

> **Σημείωση:** Τα αρχεια .sql βρίσκονται στο resources/migrations δεν μπορουν να σταλθουν ως 1 αρχείο sql. Με το που τρέξετε την εφαρμογή θα δημιουργηθούν οι πίνακες αυτόματα.
