const express = require('express');
const router = express.Router();
const UsersController = require('../controllers/usersController');

// GET /users - List semua users
router.get('/', UsersController.getAllUsers);

// GET /users/:id - Tampilkan berdasarkan id
router.get('/:id', UsersController.getUserById);

// POST /users - Tambah data
router.post('/', UsersController.createUser);

// PUT /users/:id - Edit berdasarkan id
router.put('/:id', UsersController.updateUser);

// PATCH /users/:id - Edit berdasarkan id (alternative)
router.patch('/:id', UsersController.updateUser);

// DELETE /users/:id - Hapus berdasarkan id
router.delete('/:id', UsersController.deleteUser);

// POST /users/login - Login (endpoint tambahan untuk autentikasi)
router.post('/login', UsersController.login);

module.exports = router;
