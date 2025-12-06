const UsersService = require('../services/usersService');

class UsersController {
  // GET /users - List semua users
  static async getAllUsers(req, res) {
    try {
      const users = await UsersService.select();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // GET /users/:id - Tampilkan berdasarkan id
  static async getUserById(req, res) {
    try {
      const user = await UsersService.selectById(req.params.id);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json(user);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // POST /users - Tambah data (register)
  static async createUser(req, res) {
    try {
      const { username, email, password } = req.body;

      // Validasi field wajib
      if (!username || !email || !password) {
        return res.status(400).json({ error: 'Username, email, and password are required' });
      }

      // Cek email sudah ada
      const emailExists = await UsersService.checkEmailExists(email);
      if (emailExists) {
        return res.status(409).json({ error: 'Email already exists' });
      }

      const userId = await UsersService.add(req.body);
      const newUser = await UsersService.selectById(userId);

      res.status(201).json({
        message: 'User created successfully',
        data: newUser
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // PUT/PATCH /users/:id - Edit berdasarkan id
  static async updateUser(req, res) {
    try {
      const affectedRows = await UsersService.update(req.params.id, req.body);

      if (affectedRows === 0) {
        return res.status(404).json({ error: 'User not found' });
      }

      const updatedUser = await UsersService.selectById(req.params.id);

      res.json({
        message: 'User updated successfully',
        data: updatedUser
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // DELETE /users/:id - Hapus berdasarkan id
  static async deleteUser(req, res) {
    try {
      const affectedRows = await UsersService.delete(req.params.id);

      if (affectedRows === 0) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json({ message: 'User deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // POST /users/login - Login (tambahan untuk autentikasi)
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
      }

      const user = await UsersService.checkLogin(email, password);

      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      res.json({
        message: 'Login successful',
        data: user
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = UsersController;
