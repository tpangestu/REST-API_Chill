# Chill API - REST API with Node.js, Express.js & MySQL

REST API untuk aplikasi streaming video Chill dengan fitur CRUD movies dan users menggunakan arsitektur Service Layer.

## Tech Stack

- Node.js
- Express.js v5.2.1
- MySQL2 v3.15.3
- MySQL (XAMPP)
- Bcrypt v6.0.0 (password hashing)
- CORS
- Dotenv (environment variables)
- Nodemon (development)

## Arsitektur

Aplikasi ini menggunakan arsitektur 3-layer:
- **Routes**: Mendefinisikan endpoint API
- **Controllers**: Menangani HTTP request/response
- **Services**: Implementasi business logic dan DML operations (SELECT, INSERT, UPDATE, DELETE)

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
1. Buka XAMPP dan start Apache & MySQL
2. Buka phpMyAdmin (http://localhost/phpmyadmin)
3. Import file `chill_db.sql` atau jalankan query SQL di dalamnya

### 3. Configure Environment
Edit file `.env` jika diperlukan (default sudah sesuai dengan XAMPP):
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=chill_db
DB_PORT=3306
```

### 4. Run Server
Development mode (auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server akan berjalan di: http://localhost:3000

## API Endpoints

### Movies Endpoints

| Method | Endpoint | Keterangan |
|--------|----------|------------|
| GET | /api/movies | List semua movies |
| GET | /api/movies/:id | Tampilkan berdasarkan id |
| POST | /api/movies | Tambah data |
| PUT/PATCH | /api/movies/:id | Edit berdasarkan id |
| DELETE | /api/movies/:id | Hapus berdasarkan id |

### Users Endpoints

| Method | Endpoint | Keterangan |
|--------|----------|------------|
| GET | /api/users | List semua users |
| GET | /api/users/:id | Tampilkan berdasarkan id |
| POST | /api/users | Tambah data |
| PUT/PATCH | /api/users/:id | Edit berdasarkan id |
| DELETE | /api/users/:id | Hapus berdasarkan id |
| POST | /api/users/login | Login |

## DML Operations (Service Layer)

### Movies Service
- `select()` - SELECT * untuk ambil semua data
- `selectById(id)` - SELECT BY ID
- `add(movieData)` - INSERT data baru
- `update(id, movieData)` - UPDATE berdasarkan id
- `delete(id)` - DELETE berdasarkan id

### Users Service
- `select()` - SELECT * untuk ambil semua data
- `selectById(id)` - SELECT BY ID
- `add(userData)` - INSERT data baru (dengan hash password)
- `update(id, userData)` - UPDATE berdasarkan id
- `delete(id)` - DELETE berdasarkan id
- `checkLogin(email, password)` - Helper untuk login

## Testing dengan Postman

### Movies API

#### 1. GET All Movies
```
GET http://localhost:3000/api/movies
```

#### 2. GET Movie by ID
```
GET http://localhost:3000/api/movies/1
```

#### 3. POST Create Movie
```
POST http://localhost:3000/api/movies
Content-Type: application/json

{
  "title": "Spider-Man",
  "type": "film",
  "rating": "8.5",
  "genre": "Action, Adventure",
  "duration": "2j 15m",
  "releaseDate": "2025",
  "image": "https://example.com/spiderman.jpg",
  "imageLandscape": "https://example.com/spiderman-landscape.jpg",
  "sinopsis": "Peter Parker becomes Spider-Man..."
}
```

#### 4. PUT/PATCH Update Movie
```
PUT http://localhost:3000/api/movies/1
Content-Type: application/json

{
  "title": "Spider-Man Updated",
  "rating": "9.0"
}
```

#### 5. DELETE Movie
```
DELETE http://localhost:3000/api/movies/1
```

### Users API

#### 1. GET All Users
```
GET http://localhost:3000/api/users
```

#### 2. GET User by ID
```
GET http://localhost:3000/api/users/2
```

#### 3. POST Create User (Register)
```
POST http://localhost:3000/api/users
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "avatar": "https://example.com/avatar.jpg"
}
```

#### 4. POST Login
```
POST http://localhost:3000/api/users/login
Content-Type: application/json

{
  "email": "tripangestu28@gmail.com",
  "password": "password123"
}
```

#### 5. PUT/PATCH Update User
```
PUT http://localhost:3000/api/users/2
Content-Type: application/json

{
  "username": "newusername",
  "avatar": "https://example.com/new-avatar.jpg"
}
```

#### 6. DELETE User
```
DELETE http://localhost:3000/api/users/2
```

## Project Structure

```
Mission Inter BE 2/
├── src/
│   ├── config/
│   │   └── database.js          # Database connection
│   ├── services/
│   │   ├── moviesService.js     # Movies DML operations
│   │   └── usersService.js      # Users DML operations
│   ├── controllers/
│   │   ├── moviesController.js  # Movies request handler
│   │   └── usersController.js   # Users request handler
│   ├── routes/
│   │   ├── moviesRoutes.js      # Movies API endpoints
│   │   └── usersRoutes.js       # Users API endpoints
│   └── index.js                 # Main server file
├── node_modules/                # Dependencies (auto-generated)
├── .env                         # Environment variables
├── .gitignore
├── chill_db.sql                 # Database schema & sample data
├── package.json
├── package-lock.json
└── README.md
```

## Database Schema

### Table: moviesData
**Field Wajib:**
- `title` (VARCHAR 255) - Judul film/series
- `type` (ENUM: 'film' atau 'series') - Tipe konten

**Field Opsional:**
- `rating` (VARCHAR 10) - Rating film
- `genre` (VARCHAR 255) - Genre film
- `duration` (VARCHAR 50) - Durasi film
- `releaseDate` (VARCHAR 10) - Tahun rilis
- `isPremium` (BOOLEAN) - Status premium
- `topTenRank` (BOOLEAN) - Top 10 ranking
- `newEps` (BOOLEAN) - Episode baru
- `image` (TEXT) - URL gambar portrait
- `imageLandscape` (TEXT) - URL gambar landscape
- `progress` (VARCHAR 10) - Progress menonton
- `continueWatching` (BOOLEAN) - Continue watching
- `topRate` (BOOLEAN) - Top rated
- `trending` (BOOLEAN) - Trending
- `continueWatchingSeries` (BOOLEAN) - Continue watching series
- `popularSeries` (BOOLEAN) - Popular series
- `topRateSeries` (BOOLEAN) - Top rated series
- `trendingSeries` (BOOLEAN) - Trending series
- `continueWatchingFilm` (BOOLEAN) - Continue watching film
- `popularFilm` (BOOLEAN) - Popular film
- `topRateFilm` (BOOLEAN) - Top rated film
- `trendingFilm` (BOOLEAN) - Trending film
- `sinopsis` (TEXT) - Sinopsis film

### Table: users
**Field Wajib:**
- `username` (VARCHAR 100) - Nama user
- `email` (VARCHAR 255) - Email (unique)
- `password` (VARCHAR 255) - Password (akan di-hash otomatis)

**Field Opsional:**
- `avatar` (TEXT) - URL avatar user

## Notes

- Password di-hash menggunakan bcrypt v6.0.0 dengan salt rounds 10
- Default avatar akan digenerate otomatis jika tidak disediakan saat register
- CORS sudah diaktifkan untuk semua origins
- Database sudah include sample data
- Gunakan PUT atau PATCH untuk update (keduanya didukung)
- Nama tabel di database adalah `moviesData` dan `users`
- Database menggunakan MySQL2 dengan koneksi promise-based
