import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiClock, FiMapPin, FiCalendar, FiMinus, FiPlus, FiChevronRight } from 'react-icons/fi';
import { MdLocalMovies, MdEventSeat } from 'react-icons/md';
import { fetchMovie, fetchMovieCinemas, fetchCinemas } from '../services/api';
import { useBooking } from '../context/BookingContext';
import { PageLoader, Spinner } from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const ROWS    = ['A','B','C','D','E','F'];
const COLS    = 10;
const PRICE   = 250; // base price per ticket (₹)

// Fake occupied seats for demo
const OCCUPIED = ['A3','A4','B7','C2','C5','D9','E1','F4','F5'];

export default function BookingPage() {
  const { id }            = useParams();
  const navigate          = useNavigate();
  const { booking, updateBooking, user } = useBooking();

  const [movie,   setMovie]   = useState(booking.movie || null);
  const [cinemas, setCinemas] = useState([]);
  const [loading, setLoading] = useState(!booking.movie);
  const [cinema,  setCinema]  = useState(booking.cinema || null);
  const [seats,   setSeats]   = useState(booking.seats  || []);
  const [qty,     setQty]     = useState(booking.ticketCount || 1);

  useEffect(() => {
    if (!booking.movie) {
      setLoading(true);
      fetchMovie(id)
        .then((r) => setMovie(r.data.data))
        .catch(() => { toast.error('Movie not found'); navigate('/movies'); })
        .finally(() => setLoading(false));
    }
    // Try movie-specific cinemas first, fall back to all cinemas
    fetchMovieCinemas(id)
      .then((r) => {
        const linked = r.data.data || [];
        if (linked.length > 0) {
          setCinemas(linked);
        } else {
          return fetchCinemas().then((c) => setCinemas(c.data.data || []));
        }
      })
      .catch(() => fetchCinemas().then((c) => setCinemas(c.data.data || [])).catch(() => setCinemas([])));
  }, [id]);

  const formatTime = (t) => {
    if (!t) return 'TBA';
    const [h, m] = t.split(':');
    const hr = parseInt(h, 10);
    return `${hr > 12 ? hr - 12 : hr}:${m} ${hr >= 12 ? 'PM' : 'AM'}`;
  };

  const toggleSeat = (seat) => {
    if (OCCUPIED.includes(seat)) return;
    setSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((s) => s !== seat)
        : prev.length < qty
          ? [...prev, seat]
          : (toast.error(`Select only ${qty} seat(s) for ${qty} ticket(s)`), prev)
    );
  };

  const totalPrice = qty * PRICE;

  const handleContinue = () => {
    if (!cinema) return toast.error('Please select a cinema');
    if (seats.length < qty) return toast.error(`Please select ${qty} seat(s)`);
    if (!user) return toast.error('Please login first to book tickets');

    updateBooking({ movie, cinema, seats, ticketCount: qty, totalPrice });
    navigate('/payment');
  };

  if (loading) return <PageLoader />;
  if (!movie)  return null;

  return (
    <div className="min-h-screen bg-cinema-black pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <span className="hover:text-white cursor-pointer" onClick={() => navigate('/movies')}>Movies</span>
          <FiChevronRight size={14} />
          <span className="text-white font-medium truncate max-w-[200px]">{movie.description}</span>
          <FiChevronRight size={14} />
          <span className="text-cinema-red">Booking</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left: Movie Info + Cinema + Seats */}
          <div className="lg:col-span-2 space-y-6">

            {/* Movie info card */}
            <div className="card p-6 flex gap-5">
              <div className="w-20 h-28 bg-gradient-to-b from-red-900 to-black rounded-lg flex items-center justify-center shrink-0">
                <MdLocalMovies className="text-white text-3xl" />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-xl font-bold text-white mb-3 leading-tight">{movie.description}</h1>
                <div className="space-y-2">
                  {movie.showtime && (
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <FiClock size={14} className="text-cinema-red" />
                      {formatTime(movie.showtime)}
                    </div>
                  )}
                  {movie.location && (
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <FiMapPin size={14} className="text-cinema-red" />
                      {movie.location}
                    </div>
                  )}
                  {movie.date && (
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <FiCalendar size={14} className="text-cinema-red" />
                      {new Date(movie.date).toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Cinema selection */}
            <div className="card p-6">
              <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
                🎭 Select Cinema
              </h2>
              {cinemas.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-gray-500 text-sm">No cinemas available. Make sure the backend seed data is loaded.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cinemas.map((c) => (
                    <button key={c.cinema_id} onClick={() => setCinema(c)}
                      className={`p-4 rounded-xl border text-left transition-all duration-200
                        ${cinema?.cinema_id === c.cinema_id
                          ? 'border-cinema-red bg-cinema-red/10 text-white'
                          : 'border-cinema-border text-gray-400 hover:border-gray-500 hover:text-white'}`}>
                      <p className="font-medium">{c.cinema_name}</p>
                      <p className="text-xs mt-1 opacity-70">{c.cinema_location}</p>
                      {c.total_screens && <p className="text-xs mt-0.5 opacity-50">{c.total_screens} screens</p>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Ticket Quantity */}
            <div className="card p-6">
              <h2 className="text-white font-semibold mb-4">🎟️ Ticket Quantity</h2>
              <div className="flex items-center gap-4">
                <button onClick={() => { const n = Math.max(1, qty-1); setQty(n); setSeats([]); }}
                  className="w-10 h-10 rounded-full border border-cinema-border text-white hover:border-cinema-red hover:bg-cinema-red/10
                    flex items-center justify-center transition-all">
                  <FiMinus size={16} />
                </button>
                <span className="text-3xl font-bold text-white w-8 text-center">{qty}</span>
                <button onClick={() => { const n = Math.min(10, qty+1); setQty(n); setSeats([]); }}
                  className="w-10 h-10 rounded-full border border-cinema-border text-white hover:border-cinema-red hover:bg-cinema-red/10
                    flex items-center justify-center transition-all">
                  <FiPlus size={16} />
                </button>
                <span className="text-gray-400 text-sm ml-2">Max 10 per booking</span>
              </div>
            </div>

            {/* Seat Grid */}
            <div className="card p-6">
              <h2 className="text-white font-semibold mb-2 flex items-center gap-2">
                <MdEventSeat className="text-cinema-red" /> Select Seats
              </h2>
              <p className="text-gray-500 text-xs mb-5">Select {qty} seat(s) · {seats.length} selected</p>

              {/* Screen */}
              <div className="text-center mb-6">
                <div className="inline-block px-16 py-2 bg-gradient-to-b from-cinema-red/30 to-transparent
                  rounded-t-3xl border-t-2 border-x-2 border-cinema-red/30 text-xs text-cinema-red/60 tracking-widest uppercase">
                  SCREEN
                </div>
              </div>

              {/* Seat map */}
              <div className="space-y-3 overflow-x-auto">
                {ROWS.map((row) => (
                  <div key={row} className="flex items-center gap-2 min-w-max mx-auto justify-center">
                    <span className="text-gray-600 text-xs w-4 shrink-0">{row}</span>
                    <div className="flex gap-1.5">
                      {Array.from({ length: COLS }, (_, i) => {
                        const seatId = `${row}${i + 1}`;
                        const isOccupied = OCCUPIED.includes(seatId);
                        const isSelected = seats.includes(seatId);
                        return (
                          <button
                            key={seatId}
                            onClick={() => toggleSeat(seatId)}
                            disabled={isOccupied}
                            title={seatId}
                            className={`w-8 h-7 rounded-t-lg text-[10px] font-medium transition-all duration-150 border-b-2
                              ${isOccupied
                                ? 'bg-gray-700 border-gray-600 text-gray-600 cursor-not-allowed'
                                : isSelected
                                  ? 'bg-cinema-red border-red-800 text-white scale-110 shadow-lg shadow-cinema-red/30'
                                  : 'bg-cinema-card border-cinema-border text-gray-400 hover:bg-cinema-red/20 hover:border-cinema-red/50 hover:text-white'
                              }`}
                          >
                            {i + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="flex items-center gap-6 mt-6 justify-center flex-wrap">
                {[
                  { color: 'bg-cinema-card border-cinema-border', label: 'Available' },
                  { color: 'bg-cinema-red border-red-800', label: 'Selected' },
                  { color: 'bg-gray-700 border-gray-600', label: 'Occupied' },
                ].map(({ color, label }) => (
                  <div key={label} className="flex items-center gap-2">
                    <div className={`w-6 h-5 rounded-t-md border-b-2 ${color}`} />
                    <span className="text-gray-400 text-xs">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24 space-y-5">
              <h2 className="text-white font-semibold text-lg">Booking Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Movie</span>
                  <span className="text-white text-right max-w-[60%] truncate">{movie.description}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Cinema</span>
                  <span className="text-white">{cinema?.cinema_name || '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Showtime</span>
                  <span className="text-white">{formatTime(movie.showtime)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Tickets</span>
                  <span className="text-white">{qty}</span>
                </div>
                {seats.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Seats</span>
                    <span className="text-cinema-red font-medium">{seats.join(', ')}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-cinema-border pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Price per ticket</span>
                  <span className="text-white">₹{PRICE}</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span className="text-white">Total</span>
                  <span className="text-cinema-red text-xl">₹{totalPrice}</span>
                </div>
              </div>

              <button
                onClick={handleContinue}
                className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 animate-pulse-red"
              >
                Continue to Payment <FiChevronRight />
              </button>

              <p className="text-gray-600 text-xs text-center">
                Secure booking · Instant confirmation
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
