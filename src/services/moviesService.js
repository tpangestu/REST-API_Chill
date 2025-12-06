const db = require('../config/database');

class MoviesService {
  // SELECT * - Ambil semua data
  static async select() {
    const [rows] = await db.query('SELECT * FROM moviesData ORDER BY createdAt DESC');
    return rows;
  }

  // SELECT BY ID - Ambil data berdasarkan id
  static async selectById(id) {
    const [rows] = await db.query('SELECT * FROM moviesData WHERE id = ?', [id]);
    return rows[0];
  }

  // INSERT - Tambah data baru
  static async add(movieData) {
    const query = `
      INSERT INTO moviesData (
        title, rating, genre, duration, releaseDate, isPremium, topTenRank, newEps, type,
        image, imageLandscape, progress, continueWatching, topRate, trending,
        continueWatchingSeries, popularSeries, topRateSeries, trendingSeries,
        continueWatchingFilm, popularFilm, topRateFilm, trendingFilm, sinopsis
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      movieData.title,
      movieData.rating || null,
      movieData.genre || null,
      movieData.duration || null,
      movieData.releaseDate || null,
      movieData.isPremium || false,
      movieData.topTenRank || false,
      movieData.newEps || false,
      movieData.type,
      movieData.image || null,
      movieData.imageLandscape || null,
      movieData.progress || '0',
      movieData.continueWatching || false,
      movieData.topRate || false,
      movieData.trending || false,
      movieData.continueWatchingSeries || false,
      movieData.popularSeries || false,
      movieData.topRateSeries || false,
      movieData.trendingSeries || false,
      movieData.continueWatchingFilm || false,
      movieData.popularFilm || false,
      movieData.topRateFilm || false,
      movieData.trendingFilm || false,
      movieData.sinopsis || null
    ];

    const [result] = await db.query(query, values);
    return result.insertId;
  }

  // UPDATE - Update data berdasarkan id
  static async update(id, movieData) {
    const fields = [];
    const values = [];

    // Hanya update field yang dikirim
    Object.keys(movieData).forEach(key => {
      fields.push(`${key} = ?`);
      values.push(movieData[key]);
    });

    values.push(id);

    const query = `UPDATE moviesData SET ${fields.join(', ')} WHERE id = ?`;
    const [result] = await db.query(query, values);
    return result.affectedRows;
  }

  // DELETE - Hapus data berdasarkan id
  static async delete(id) {
    const [result] = await db.query('DELETE FROM moviesData WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = MoviesService;
