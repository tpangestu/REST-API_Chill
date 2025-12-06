-- Create database
CREATE DATABASE IF NOT EXISTS chill_db;
USE chill_db;

-- Table: moviesData
CREATE TABLE IF NOT EXISTS moviesData (
  id INT AUTO_INCREMENT PRIMARY KEY,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  title VARCHAR(255) NOT NULL,
  rating VARCHAR(10),
  genre VARCHAR(255),
  duration VARCHAR(50),
  releaseDate VARCHAR(10),
  isPremium BOOLEAN DEFAULT FALSE,
  topTenRank BOOLEAN DEFAULT FALSE,
  newEps BOOLEAN DEFAULT FALSE,
  type ENUM('film', 'series') NOT NULL,
  image TEXT,
  imageLandscape TEXT,
  progress VARCHAR(10),
  continueWatching BOOLEAN DEFAULT FALSE,
  topRate BOOLEAN DEFAULT FALSE,
  trending BOOLEAN DEFAULT FALSE,
  continueWatchingSeries BOOLEAN DEFAULT FALSE,
  popularSeries BOOLEAN DEFAULT FALSE,
  topRateSeries BOOLEAN DEFAULT FALSE,
  trendingSeries BOOLEAN DEFAULT FALSE,
  continueWatchingFilm BOOLEAN DEFAULT FALSE,
  popularFilm BOOLEAN DEFAULT FALSE,
  topRateFilm BOOLEAN DEFAULT FALSE,
  trendingFilm BOOLEAN DEFAULT FALSE,
  sinopsis TEXT
);

-- Table: users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  avatar TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data for moviesData
INSERT INTO moviesData (
  title, rating, genre, duration, releaseDate, isPremium, topTenRank, newEps, type,
  image, imageLandscape, progress, continueWatching, topRate, trending,
  continueWatchingSeries, popularSeries, topRateSeries, trendingSeries,
  continueWatchingFilm, popularFilm, topRateFilm, trendingFilm, sinopsis
) VALUES
(
  'Deadpool', '8.0', 'Action, Comedy, Superhero', '1j 50m', '2025', FALSE, TRUE, FALSE, 'film',
  'https://ik.imagekit.io/5bezun0uk/p_deadpool.png?updatedAt=1763620844378',
  'https://ik.imagekit.io/5bezun0uk/l_deadpool.png?updatedAt=1763620847143',
  '75', TRUE, FALSE, TRUE,
  FALSE, FALSE, FALSE, FALSE,
  TRUE, TRUE, FALSE, TRUE,
  'Wade Wilson, seorang mantan tentara bayaran, menjalani eksperimen yang memberikan kekuatan penyembuhan super namun merusak penampilannya. Dengan kostum merah dan humor sarkastiknya, ia menjadi Deadpool untuk memburu pria yang hampir menghancurkan hidupnya.'
),
(
  'Demon Slayer', '8.7', 'Action, Anime, Fantasy', '55 Episode', '2025', FALSE, TRUE, TRUE, 'series',
  'https://ik.imagekit.io/5bezun0uk/p_kny.png?updatedAt=1763620844877',
  'https://ik.imagekit.io/5bezun0uk/l_KNY.jpeg?updatedAt=1763620840596',
  '10', TRUE, TRUE, TRUE,
  TRUE, TRUE, TRUE, TRUE,
  FALSE, FALSE, FALSE, FALSE,
  'Tanjiro Kamado bergabung dengan Demon Slayer Corps setelah keluarganya dibunuh oleh iblis dan adiknya Nezuko berubah menjadi iblis. Ia bertekad mencari cara untuk mengembalikan Nezuko menjadi manusia kembali.'
);

-- Insert sample data for users (password is 'password123' hashed with bcrypt)
INSERT INTO users (username, email, password, avatar) VALUES
(
  'tpangestu',
  'tripangestu28@gmail.com',
  '$2b$10$90bglwruNkTSLZEYSz1iMOpspngt4Bq5jZdtcOz4rrp.6yP1B5bnK',
  'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/82.jpg'
),
(
  'tpangestu',
  'tri@gmail.com',
  '$2b$10$CQOKjE.BYE5O2w38US3TNumCVtymIYKxtIXJ9EpLQjrg02wU5H.BK',
  'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/45.jpg'
);
