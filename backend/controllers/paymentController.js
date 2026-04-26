const db = require('../config/db');
const { asyncHandler, sendSuccess } = require('../utils/helpers');

// GET /payment-types — all payment methods
const getPaymentTypes = asyncHandler(async (req, res) => {
  const [rows] = await db.query('SELECT * FROM PAYMENT ORDER BY payment_id');
  sendSuccess(res, rows, 'Payment types fetched successfully');
});

module.exports = { getPaymentTypes };
