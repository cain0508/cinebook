const express = require('express');
const router  = express.Router();
const { getPaymentTypes } = require('../controllers/paymentController');

// GET /payment-types — all payment methods from PAYMENT table
router.get('/', getPaymentTypes);

module.exports = router;
