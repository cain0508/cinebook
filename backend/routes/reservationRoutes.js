const express = require('express');
const router = express.Router();
const {
  getAllReservations,
  getReservationById,
  getReservationsByUser,
  createReservation,
  updateReservation,
  deleteReservation,
} = require('../controllers/reservationController');

// GET    /reservations               - All reservations
// GET    /reservations/user/:userId  - Reservations for a user
// GET    /reservations/:id           - Single reservation
// POST   /reservations               - Create reservation (links cinema)
// PUT    /reservations/:id           - Update reservation
// DELETE /reservations/:id           - Delete reservation

router.get('/', getAllReservations);
router.get('/user/:userId', getReservationsByUser);
router.get('/:id', getReservationById);
router.post('/', createReservation);
router.put('/:id', updateReservation);
router.delete('/:id', deleteReservation);

module.exports = router;
