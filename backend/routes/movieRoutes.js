const express = require('express');
const router = express.Router();
const {
  getAllMovies,
  getMovieById,
  getMovieCinemas,
  createMovie,
  updateMovie,
  deleteMovie,
} = require('../controllers/movieController');

// GET    /movies              - All movies (supports ?location=&date= filters)
// GET    /movies/:id          - Single movie
// GET    /movies/:id/cinemas  - Cinemas showing this movie
// POST   /movies              - Create movie
// PUT    /movies/:id          - Update movie
// DELETE /movies/:id          - Delete movie

router.get('/', getAllMovies);
router.get('/:id/cinemas', getMovieCinemas);
router.get('/:id', getMovieById);
router.post('/', createMovie);
router.put('/:id', updateMovie);
router.delete('/:id', deleteMovie);

module.exports = router;