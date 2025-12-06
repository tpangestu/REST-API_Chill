const express = require('express');
const router = express.Router();
const MoviesController = require('../controllers/moviesController');

// GET /movies - List semua movies
router.get('/', MoviesController.getAllMovies);

// GET /movies/:id - Tampilkan berdasarkan id
router.get('/:id', MoviesController.getMovieById);

// POST /movies - Tambah data
router.post('/', MoviesController.createMovie);

// PUT /movies/:id - Edit berdasarkan id
router.put('/:id', MoviesController.updateMovie);

// PATCH /movies/:id - Edit berdasarkan id (alternative)
router.patch('/:id', MoviesController.updateMovie);

// DELETE /movies/:id - Hapus berdasarkan id
router.delete('/:id', MoviesController.deleteMovie);

module.exports = router;
