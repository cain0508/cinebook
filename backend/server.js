const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());  // Allow all origins in development
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP request logger (only in development)
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/users',         require('./routes/userRoutes'));
app.use('/movies',        require('./routes/movieRoutes'));
app.use('/cinemas',       require('./routes/cinemaRoutes'));
app.use('/reservations',  require('./routes/reservationRoutes'));
app.use('/transactions',  require('./routes/transactionRoutes'));
app.use('/payment-types', require('./routes/paymentRoutes'));

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🎬 Movie Ticket Booking API is running',
    version: '1.0.0',
    endpoints: {
      users:        '/users',
      movies:       '/movies',
      cinemas:      '/cinemas',
      reservations: '/reservations',
      transactions: '/transactions',
      paymentTypes: '/payment-types',
    },
  });
});

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use(require('./middleware/errorHandler'));

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
