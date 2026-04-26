const db = require('../config/db');
const { asyncHandler, sendSuccess, sendError, getMissingFields } = require('../utils/helpers');

// GET /movies - Get all movies (with optional filters)
const getAllMovies = asyncHandler(async (req, res) => {
  const { location, date } = req.query;
  let sql = 'SELECT * FROM MOVIE WHERE 1=1';
  const params = [];

  if (location) {
    sql += ' AND location LIKE ?';
    params.push(`%${location}%`);
  }
  if (date) {
    sql += ' AND date = ?';
    params.push(date);
  }
  sql += ' ORDER BY date DESC, showtime ASC';

  const [rows] = await db.query(sql, params);
  sendSuccess(res, rows, 'Movies fetched successfully');
});

// GET /movies/:id - Get a single movie
const getMovieById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [rows] = await db.query('SELECT * FROM MOVIE WHERE movie_id = ?', [id]);
  if (rows.length === 0) return sendError(res, 'Movie not found', 404);
  sendSuccess(res, rows[0], 'Movie fetched successfully');
});

// GET /movies/:id/cinemas - Get cinemas showing a movie
const getMovieCinemas = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [rows] = await db.query(
    `SELECT C.cinema_id, C.cinema_name, C.cinema_location, C.total_screens
     FROM CINEMA C
     INNER JOIN MOVIE_CINEMA MC ON C.cinema_id = MC.cinema_id
     WHERE MC.movie_id = ?`,
    [id]
  );
  sendSuccess(res, rows, 'Cinemas for movie fetched successfully');
});

// POST /movies - Create a new movie
const createMovie = asyncHandler(async (req, res) => {
  const { description, location, showtime, date } = req.body;

  const missing = getMissingFields(req.body, ['description', 'showtime', 'date']);
  if (missing.length > 0) {
    return sendError(res, `Missing required fields: ${missing.join(', ')}`, 400);
  }

  const [result] = await db.query(
    'INSERT INTO MOVIE (description, location, showtime, date) VALUES (?, ?, ?, ?)',
    [description, location, showtime, date]
  );
  sendSuccess(res, { movie_id: result.insertId }, 'Movie created successfully', 201);
});

// PUT /movies/:id - Update a movie
const updateMovie = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { description, location, showtime, date } = req.body;

  const [check] = await db.query('SELECT movie_id FROM MOVIE WHERE movie_id = ?', [id]);
  if (check.length === 0) return sendError(res, 'Movie not found', 404);

  await db.query(
    'UPDATE MOVIE SET description = ?, location = ?, showtime = ?, date = ? WHERE movie_id = ?',
    [description, location, showtime, date, id]
  );
  sendSuccess(res, { movie_id: parseInt(id) }, 'Movie updated successfully');
});

// DELETE /movies/:id - Delete a movie
const deleteMovie = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [check] = await db.query('SELECT movie_id FROM MOVIE WHERE movie_id = ?', [id]);
  if (check.length === 0) return sendError(res, 'Movie not found', 404);

  await db.query('DELETE FROM MOVIE WHERE movie_id = ?', [id]);
  sendSuccess(res, {}, 'Movie deleted successfully');
});

module.exports = { getAllMovies, getMovieById, getMovieCinemas, createMovie, updateMovie, deleteMovie };
