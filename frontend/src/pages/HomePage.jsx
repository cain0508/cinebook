import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiChevronRight, FiPlay, FiStar, FiTrendingUp } from 'react-icons/fi';
import { MdLocalMovies } from 'react-icons/md';
import { fetchMovies } from '../services/api';
import MovieCard from '../components/MovieCard';
import { MovieCardSkeleton } from '../components/LoadingSpinner';
import { useBooking } from '../context/BookingContext';
import toast from 'react-hot-toast';

const STATS = [
  { label: 'Movies', value: '500+' },
  { label: 'Cinemas', value: '50+' },
  { label: 'Cities',  value: '20+' },
  { label: 'Happy Customers', value: '1M+' },
];

export default function HomePage() {
  const [movies, setMovies]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [featured, setFeatured] = useState(null);
  const { updateBooking }       = useBooking();
  const navigate                = useNavigate();

  useEffect(() => {
    fetchMovies()
      .then((r) => {
        setMovies(r.data.data || []);
        if (r.data.data?.length) setFeatured(r.data.data[0]);
      })
      .catch(() => toast.error('Failed to load movies'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = movies.filter((m) =>
    (m.description || '').toLowerCase().includes(search.toLowerCase()) ||
    (m.location    || '').toLowerCase().includes(search.toLowerCase())
  );

  const trending  = filtered.slice(0, 6);
  const upcoming  = filtered.slice(3, 9);

  const handleFeaturedBook = () => {
    if (!featured) return;
    updateBooking({ movie: featured });
    navigate(`/booking/${featured.movie_id}`);
  };

  return (
    <div className="min-h-screen bg-cinema-black">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #E50914 0%, transparent 50%), radial-gradient(circle at 80% 20%, #B20710 0%, transparent 40%)' }} />

        {/* Floating film strip decorations */}
        <div className="absolute left-0 top-0 h-full w-24 opacity-5"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fff 0px, #fff 80px, transparent 80px, transparent 160px)', backgroundSize: '100% 160px' }} />
        <div className="absolute right-0 top-0 h-full w-24 opacity-5"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fff 0px, #fff 80px, transparent 80px, transparent 160px)', backgroundSize: '100% 160px' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-cinema-red/10 border border-cinema-red/30 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-cinema-red rounded-full animate-pulse" />
            <span className="text-cinema-red text-sm font-medium">Now Showing · Book Instantly</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-6 animate-slide-up">
            Your Cinema,<br />
            <span className="text-gradient">Your Way</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in">
            Discover blockbusters, book seats, and enjoy an unmatched cinema experience — all in one place.
          </p>

          {/* Search bar */}
          <div className="flex items-center gap-3 max-w-xl mx-auto mb-10 animate-slide-up">
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search movies, locations…"
                className="input-field pl-12 py-4 text-base rounded-xl"
              />
            </div>
            <button onClick={() => navigate('/movies')}
              className="btn-primary py-4 px-6 rounded-xl whitespace-nowrap">
              Search
            </button>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in">
            <Link to="/movies"
              className="btn-primary flex items-center justify-center gap-2 py-3.5 px-8 text-base rounded-xl">
              <FiPlay size={18} /> Browse Movies
            </Link>
            {featured && (
              <button onClick={handleFeaturedBook}
                className="btn-outline flex items-center justify-center gap-2 py-3.5 px-8 text-base rounded-xl">
                <MdLocalMovies size={18} /> Book Featured
              </button>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {STATS.map(({ label, value }) => (
              <div key={label} className="glass rounded-xl p-4 text-center">
                <p className="text-3xl font-black text-gradient">{value}</p>
                <p className="text-gray-400 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-0.5 h-12 bg-gradient-to-b from-cinema-red/0 to-cinema-red/60 rounded-full" />
        </div>
      </section>

      {/* ── Trending Now ──────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-cinema-red rounded-full" />
            <h2 className="section-title mb-0 flex items-center gap-2">
              <FiTrendingUp className="text-cinema-red" /> Trending Now
            </h2>
          </div>
          <Link to="/movies" className="flex items-center gap-1 text-cinema-red text-sm hover:text-red-400 transition-colors font-medium">
            See All <FiChevronRight />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {Array(6).fill(0).map((_, i) => <MovieCardSkeleton key={i} />)}
          </div>
        ) : trending.length === 0 ? (
          <div className="text-center py-16">
            <MdLocalMovies className="text-gray-700 text-6xl mx-auto mb-4" />
            <p className="text-gray-500">No movies found. Make sure your backend is running.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {trending.map((m) => <MovieCard key={m.movie_id} movie={m} />)}
          </div>
        )}
      </section>

      {/* ── Featured Banner ───────────────────────────────────── */}
      {featured && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cinema-red/20 to-cinema-black border border-cinema-red/20 p-8 md:p-12">
            <div className="absolute inset-0 opacity-10"
              style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, #E50914 0%, transparent 60%)' }} />
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="text-7xl">🎬</div>
              <div className="flex-1 text-center md:text-left">
                <span className="badge bg-cinema-red text-white mb-3">Featured</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {featured.description || 'Featured Movie'}
                </h3>
                <p className="text-gray-400 text-sm">{featured.location} · {featured.date}</p>
              </div>
              <button onClick={handleFeaturedBook} className="btn-primary flex items-center gap-2 py-3.5 px-8 shrink-0">
                <FiPlay size={18} /> Book Now
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ── Upcoming ──────────────────────────────────────────── */}
      {upcoming.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-cinema-red rounded-full" />
            <h2 className="section-title mb-0 flex items-center gap-2">
              <FiStar className="text-cinema-red" /> More Movies
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {upcoming.map((m) => <MovieCard key={m.movie_id} movie={m} />)}
          </div>
        </section>
      )}

      {/* ── How it works ──────────────────────────────────────── */}
      <section className="bg-cinema-dark border-y border-cinema-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">How It Works</h2>
            <p className="text-gray-500">Book your seat in 3 easy steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: '🎬', title: 'Choose a Movie', desc: 'Browse our extensive collection of movies and find what excites you.' },
              { step: '02', icon: '🎭', title: 'Select Your Seat', desc: 'Pick your preferred cinema, showtime, and seats with our interactive selector.' },
              { step: '03', icon: '🎟️', title: 'Enjoy the Show', desc: 'Complete payment and get your digital ticket. See you at the movies!' },
            ].map(({ step, icon, title, desc }) => (
              <div key={step} className="card p-8 text-center hover:border-cinema-red/40 transition-all duration-300 hover:-translate-y-1">
                <div className="text-5xl mb-4">{icon}</div>
                <div className="text-cinema-red font-black text-lg mb-2">{step}</div>
                <h3 className="text-white font-semibold text-lg mb-3">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
