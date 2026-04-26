const db = require('../config/db');
const { asyncHandler, sendSuccess, sendError, getMissingFields } = require('../utils/helpers');

// GET /users - Get all users
const getAllUsers = asyncHandler(async (req, res) => {
  const [rows] = await db.query('SELECT * FROM USER ORDER BY user_id');
  sendSuccess(res, rows, 'Users fetched successfully');
});

// GET /users/:id - Get single user
const getUserById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [rows] = await db.query('SELECT * FROM USER WHERE user_id = ?', [id]);
  if (rows.length === 0) return sendError(res, 'User not found', 404);
  sendSuccess(res, rows[0], 'User fetched successfully');
});

// POST /users - Create a new user
const createUser = asyncHandler(async (req, res) => {
  const { user_name, user_age, user_address, user_number } = req.body;

  const missing = getMissingFields(req.body, ['user_name', 'user_number']);
  if (missing.length > 0) {
    return sendError(res, `Missing required fields: ${missing.join(', ')}`, 400);
  }

  const [result] = await db.query(
    'INSERT INTO USER (user_name, user_age, user_address, user_number) VALUES (?, ?, ?, ?)',
    [user_name, user_age, user_address, user_number]
  );
  sendSuccess(res, { user_id: result.insertId }, 'User created successfully', 201);
});

// PUT /users/:id - Update a user
const updateUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { user_name, user_age, user_address, user_number } = req.body;

  const [check] = await db.query('SELECT user_id FROM USER WHERE user_id = ?', [id]);
  if (check.length === 0) return sendError(res, 'User not found', 404);

  await db.query(
    'UPDATE USER SET user_name = ?, user_age = ?, user_address = ?, user_number = ? WHERE user_id = ?',
    [user_name, user_age, user_address, user_number, id]
  );
  sendSuccess(res, { user_id: parseInt(id) }, 'User updated successfully');
});

// DELETE /users/:id - Delete a user
const deleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [check] = await db.query('SELECT user_id FROM USER WHERE user_id = ?', [id]);
  if (check.length === 0) return sendError(res, 'User not found', 404);

  await db.query('DELETE FROM USER WHERE user_id = ?', [id]);
  sendSuccess(res, {}, 'User deleted successfully');
});

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
