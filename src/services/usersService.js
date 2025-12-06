const db = require('../config/database');
const bcrypt = require('bcrypt');

class UsersService {
  // SELECT * - Ambil semua data
  static async select() {
    const [rows] = await db.query('SELECT id, username, email, password, avatar, createdAt FROM users ORDER BY createdAt DESC');
    return rows;
  }

  // SELECT BY ID - Ambil data berdasarkan id
  static async selectById(id) {
    const [rows] = await db.query('SELECT id, username, email, password, avatar, createdAt FROM users WHERE id = ?', [id]);
    return rows[0];
  }

  // INSERT - Tambah data baru (register)
  static async add(userData) {
    // Hash password
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const query = `
      INSERT INTO users (username, email, password, avatar)
      VALUES (?, ?, ?, ?)
    `;

    const values = [
      userData.username,
      userData.email,
      hashedPassword,
      userData.avatar || `https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/${Math.floor(Math.random() * 100)}.jpg`
    ];

    const [result] = await db.query(query, values);
    return result.insertId;
  }

  // UPDATE - Update data berdasarkan id
  static async update(id, userData) {
    const fields = [];
    const values = [];

    // Jika ada password, hash terlebih dahulu
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 10);
    }

    // Hanya update field yang dikirim
    Object.keys(userData).forEach(key => {
      if (key !== 'id' && key !== 'createdAt') {
        fields.push(`${key} = ?`);
        values.push(userData[key]);
      }
    });

    values.push(id);

    const query = `UPDATE users SET ${fields.join(', ')} WHERE id = ?`;
    const [result] = await db.query(query, values);
    return result.affectedRows;
  }

  // DELETE - Hapus data berdasarkan id
  static async delete(id) {
    const [result] = await db.query('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows;
  }

  // Helper untuk login (cek email dan password)
  static async checkLogin(email, password) {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

    if (rows.length === 0) {
      return null;
    }

    const user = rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return null;
    }

    // Return user tanpa password
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  // Helper untuk cek email sudah ada
  static async checkEmailExists(email) {
    const [rows] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    return rows.length > 0;
  }
}

module.exports = UsersService;
