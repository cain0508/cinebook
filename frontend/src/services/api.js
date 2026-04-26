import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Response interceptor for uniform error handling
API.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.message || err.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// ── Movies ──────────────────────────────────────────────────────────────────
export const fetchMovies  = (params) => API.get('/movies', { params });
export const fetchMovie   = (id)     => API.get(`/movies/${id}`);
export const fetchMovieCinemas = (id) => API.get(`/movies/${id}/cinemas`);

// ── Users ────────────────────────────────────────────────────────────────────
export const createUser   = (data)   => API.post('/users', data);
export const fetchUsers   = ()       => API.get('/users');

// ── Reservations ─────────────────────────────────────────────────────────────
export const createReservation   = (data)   => API.post('/reservations', data);
export const fetchReservations   = ()       => API.get('/reservations');
export const fetchUserReservations = (uid)  => API.get(`/reservations/user/${uid}`);
export const fetchReservation    = (id)     => API.get(`/reservations/${id}`);

// ── Transactions ──────────────────────────────────────────────────────────────
export const createTransaction   = (data) => API.post('/transactions', data);
export const fetchUserTransactions = (uid) => API.get(`/transactions/user/${uid}`);

// ── Cinemas ───────────────────────────────────────────────────────────────────
export const fetchCinemas      = ()     => API.get('/cinemas');
export const fetchCinema       = (id)   => API.get(`/cinemas/${id}`);
export const fetchCinemaMovies = (id)   => API.get(`/cinemas/${id}/movies`);

// ── Payment Types ─────────────────────────────────────────────────────────────
export const fetchPaymentTypes = ()     => API.get('/payment-types');

export default API;
