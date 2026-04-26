const db = require('../config/db');
const { asyncHandler, sendSuccess, sendError, getMissingFields } = require('../utils/helpers');

// GET /reservations - Get all reservations
const getAllReservations = asyncHandler(async (req, res) => {
  const [rows] = await db.query(
    `SELECT R.*, U.user_name, U.user_number
     FROM RESERVATION R
     LEFT JOIN USER U ON R.user_id = U.user_id
     ORDER BY R.date DESC`
  );
  sendSuccess(res, rows, 'Reservations fetched successfully');
});

// GET /reservations/:id - Get a single reservation
const getReservationById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [rows] = await db.query(
    `SELECT R.*, U.user_name, U.user_number
     FROM RESERVATION R
     LEFT JOIN USER U ON R.user_id = U.user_id
     WHERE R.res_code = ?`,
    [id]
  );
  if (rows.length === 0) return sendError(res, 'Reservation not found', 404);
  sendSuccess(res, rows[0], 'Reservation fetched successfully');
});

// GET /reservations/user/:userId - Get all reservations for a user
const getReservationsByUser = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const [rows] = await db.query(
    `SELECT R.*, RC.cinema_id, C.cinema_name
     FROM RESERVATION R
     LEFT JOIN RESERVATION_CINEMA RC ON R.res_code = RC.res_code
     LEFT JOIN CINEMA C ON RC.cinema_id = C.cinema_id
     WHERE R.user_id = ?
     ORDER BY R.date DESC`,
    [userId]
  );
  sendSuccess(res, rows, 'User reservations fetched successfully');
});

// POST /reservations - Create a new reservation
const createReservation = asyncHandler(async (req, res) => {
  const { name, cont_num, user_id, cinema_id } = req.body;

  const missing = getMissingFields(req.body, ['name', 'cont_num', 'user_id']);
  if (missing.length > 0) {
    return sendError(res, `Missing required fields: ${missing.join(', ')}`, 400);
  }

  // Verify user exists
  const [userCheck] = await db.query('SELECT user_id FROM USER WHERE user_id = ?', [user_id]);
  if (userCheck.length === 0) return sendError(res, 'User not found', 404);

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    const [result] = await conn.query(
      'INSERT INTO RESERVATION (name, cont_num, date, user_id) VALUES (?, ?, CURDATE(), ?)',
      [name, cont_num, user_id]
    );
    const res_code = result.insertId;

    // Link to cinema if provided
    if (cinema_id) {
      await conn.query(
        'INSERT INTO RESERVATION_CINEMA (res_code, cinema_id) VALUES (?, ?)',
        [res_code, cinema_id]
      );
    }

    await conn.commit();
    sendSuccess(res, { res_code }, 'Reservation created successfully', 201);
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
});

// PUT /reservations/:id - Update a reservation
const updateReservation = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, cont_num } = req.body;

  const [check] = await db.query('SELECT res_code FROM RESERVATION WHERE res_code = ?', [id]);
  if (check.length === 0) return sendError(res, 'Reservation not found', 404);

  await db.query(
    'UPDATE RESERVATION SET name = ?, cont_num = ? WHERE res_code = ?',
    [name, cont_num, id]
  );
  sendSuccess(res, { res_code: parseInt(id) }, 'Reservation updated successfully');
});

// DELETE /reservations/:id - Delete a reservation
const deleteReservation = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [check] = await db.query('SELECT res_code FROM RESERVATION WHERE res_code = ?', [id]);
  if (check.length === 0) return sendError(res, 'Reservation not found', 404);

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query('DELETE FROM RESERVATION_CINEMA WHERE res_code = ?', [id]);
    await conn.query('DELETE FROM RESERVATION WHERE res_code = ?', [id]);
    await conn.commit();
    sendSuccess(res, {}, 'Reservation deleted successfully');
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
});

module.exports = {
  getAllReservations,
  getReservationById,
  getReservationsByUser,
  createReservation,
  updateReservation,
  deleteReservation,
};
