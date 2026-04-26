const express = require('express');
const router  = express.Router();
const { getAllCinemas, getCinemaById, getCinemaMovies, createCinema } = require('../controllers/cinemaController');

// GET  /cinemas              — all cinemas (with branch count)
// GET  /cinemas/:id          — single cinema + branches
// GET  /cinemas/:id/movies   — movies at this cinema
// POST /cinemas              — create cinema

router.get('/',              getAllCinemas);
router.get('/:id/movies',    getCinemaMovies);
router.get('/:id',           getCinemaById);
router.post('/',             createCinema);

module.exports = router;
