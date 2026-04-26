const db = require('../config/db');
const { asyncHandler, sendSuccess, sendError, getMissingFields } = require('../utils/helpers');

// GET /transactions - Get all transactions
const getAllTransactions = asyncHandler(async (req, res) => {
  const [rows] = await db.query(
    `SELECT T.*, U.user_name, R.name AS reservation_name
     FROM \`TRANSACTION\` T
     LEFT JOIN USER U ON T.user_id = U.user_id
     LEFT JOIN RESERVATION R ON T.res_id = R.res_code
     ORDER BY T.trans_date DESC`
  );
  sendSuccess(res, rows, 'Transactions fetched successfully');
});

// GET /transactions/:id - Get a single transaction
const getTransactionById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [rows] = await db.query(
    `SELECT T.*, U.user_name, R.name AS reservation_name
     FROM \`TRANSACTION\` T
     LEFT JOIN USER U ON T.user_id = U.user_id
     LEFT JOIN RESERVATION R ON T.res_id = R.res_code
     WHERE T.trans_no = ?`,
    [id]
  );
  if (rows.length === 0) return sendError(res, 'Transaction not found', 404);
  sendSuccess(res, rows[0], 'Transaction fetched successfully');
});

// GET /transactions/user/:userId - Get transactions for a specific user
const getTransactionsByUser = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const [rows] = await db.query(
    `SELECT T.*, R.name AS reservation_name
     FROM \`TRANSACTION\` T
     LEFT JOIN RESERVATION R ON T.res_id = R.res_code
     WHERE T.user_id = ?
     ORDER BY T.trans_date DESC`,
    [userId]
  );
  sendSuccess(res, rows, 'User transactions fetched successfully');
});

// Helper: extract YYYY-MM-DD from any date value (handles ISO strings like 2026-05-03T18:30:00.000Z)
const toSqlDate = (val) => {
  if (!val) return null;
  const d = new Date(val);
  if (isNaN(d.getTime())) return null;
  return d.toISOString().split('T')[0]; // → '2026-05-03'
};

// POST /transactions - Create a new transaction
const createTransaction = asyncHandler(async (req, res) => {
  const { user_id, res_id, total_payment, payment_type, start_date, end_date } = req.body;

  const missing = getMissingFields(req.body, ['user_id', 'res_id', 'total_payment', 'payment_type']);
  if (missing.length > 0) {
    return sendError(res, `Missing required fields: ${missing.join(', ')}`, 400);
  }

  // Verify user and reservation exist
  const [userCheck] = await db.query('SELECT user_id FROM USER WHERE user_id = ?', [user_id]);
  if (userCheck.length === 0) return sendError(res, 'User not found', 404);

  const [resCheck] = await db.query('SELECT res_code FROM RESERVATION WHERE res_code = ?', [res_id]);
  if (resCheck.length === 0) return sendError(res, 'Reservation not found', 404);

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    const [result] = await conn.query(
      `INSERT INTO \`TRANSACTION\` (user_id, res_id, trans_date, start_date, end_date, total_payment, payment_type)
       VALUES (?, ?, CURDATE(), ?, ?, ?, ?)`,
      [user_id, res_id, toSqlDate(start_date), toSqlDate(end_date), total_payment, payment_type]
    );

    await conn.commit();
    sendSuccess(res, { trans_no: result.insertId }, 'Payment successful', 201);
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
});

// DELETE /transactions/:id - Cancel/delete a transaction
const deleteTransaction = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [check] = await db.query('SELECT trans_no FROM `TRANSACTION` WHERE trans_no = ?', [id]);
  if (check.length === 0) return sendError(res, 'Transaction not found', 404);

  await db.query('DELETE FROM `TRANSACTION` WHERE trans_no = ?', [id]);
  sendSuccess(res, {}, 'Transaction deleted successfully');
});

module.exports = {
  getAllTransactions,
  getTransactionById,
  getTransactionsByUser,
  createTransaction,
  deleteTransaction,
};
