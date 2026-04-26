const express = require('express');
const router = express.Router();
const {
  getAllTransactions,
  getTransactionById,
  getTransactionsByUser,
  createTransaction,
  deleteTransaction,
} = require('../controllers/transactionController');

// GET    /transactions               - All transactions
// GET    /transactions/user/:userId  - Transactions for a user
// GET    /transactions/:id           - Single transaction
// POST   /transactions               - Create transaction (payment)
// DELETE /transactions/:id           - Cancel transaction

router.get('/', getAllTransactions);
router.get('/user/:userId', getTransactionsByUser);
router.get('/:id', getTransactionById);
router.post('/', createTransaction);
router.delete('/:id', deleteTransaction);

module.exports = router;
