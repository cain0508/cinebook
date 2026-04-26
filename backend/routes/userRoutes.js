const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userController');

// GET    /users         - All users
// GET    /users/:id     - Single user
// POST   /users         - Create user
// PUT    /users/:id     - Update user
// DELETE /users/:id     - Delete user

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
