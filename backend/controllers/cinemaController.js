const db = require('../config/db');
const { asyncHandler, sendSuccess, sendError } = require('../utils/helpers');

// GET /cinemas — all cinemas
const getAllCinemas = asyncHandler(async (req, res) => {
  const [rows] = await db.query(
    `SELECT C.*, COUNT(B.bran_id) AS branch_count
     FROM CINEMA C
     LEFT JOIN BRANCH B ON C.cinema_id = B.cinema_id
     GROUP BY C.cinema_id
     ORDER BY C.cinema_name`
  );
  sendSuccess(res, rows, 'Cinemas fetched successfully');
});

// GET /cinemas/:id — single cinema with its branches
const getCinemaById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [cinema] = await db.query('SELECT * FROM CINEMA WHERE cinema_id = ?', [id]);
  if (cinema.length === 0) return sendError(res, 'Cinema not found', 404);

  const [branches] = await db.query(
    `SELECT B.*, M.manager_details
     FROM BRANCH B
     LEFT JOIN MANAGER M ON B.bran_id = M.bran_id
     WHERE B.cinema_id = ?`, [id]
  );
  sendSuccess(res, { ...cinema[0], branches }, 'Cinema fetched successfully');
});

// GET /cinemas/:id/movies — movies showing at a cinema
const getCinemaMovies = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [rows] = await db.query(
    `SELECT M.*
     FROM MOVIE M
     INNER JOIN MOVIE_CINEMA MC ON M.movie_id = MC.movie_id
     WHERE MC.cinema_id = ?
     ORDER BY M.date ASC, M.showtime ASC`, [id]
  );
  sendSuccess(res, rows, 'Cinema movies fetched successfully');
});

// POST /cinemas — create cinema
const createCinema = asyncHandler(async (req, res) => {
  const { cinema_name, cinema_location, total_screens } = req.body;
  if (!cinema_name || !cinema_location) return sendError(res, 'cinema_name and cinema_location are required', 400);
  const [result] = await db.query(
    'INSERT INTO CINEMA (cinema_name, cinema_location, total_screens) VALUES (?, ?, ?)',
    [cinema_name, cinema_location, total_screens || 1]
  );
  sendSuccess(res, { cinema_id: result.insertId }, 'Cinema created', 201);
});

module.exports = { getAllCinemas, getCinemaById, getCinemaMovies, createCinema };
