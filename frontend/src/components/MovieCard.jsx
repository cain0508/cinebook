import { useNavigate } from 'react-router-dom';
import { FiClock, FiMapPin, FiCalendar } from 'react-icons/fi';
import { MdLocalMovies } from 'react-icons/md';
import { useBooking } from '../context/BookingContext';

// Cinematic poster images from Unsplash (deterministic by movie_id)
const POSTER_COLORS = [
  'from-red-900 to-black',
  'from-blue-900 to-black',
  'from-purple-900 to-black',
  'from-green-900 to-black',
  'from-yellow-900 to-black',
  'from-pink-900 to-black',
];

const MOVIE_ICONS = ['🎬', '🎥', '🎞️', '🍿', '🎭', '🌟'];

export default function MovieCard({ movie }) {
  const { updateBooking } = useBooking();
  const navigate = useNavigate();

  const colorIdx  = (movie.movie_id || 0) % POSTER_COLORS.length;
  const iconIdx   = (movie.movie_id || 0) % MOVIE_ICONS.length;
  const title     = movie.description || 'Untitled Movie';
  const shortTitle = title.length > 30 ? title.substring(0, 30) + '…' : title;

  const formatTime = (t) => {
    if (!t) return 'TBA';
    try {
      const [h, m] = t.split(':');
      const hr = parseInt(h, 10);
      return `${hr > 12 ? hr - 12 : hr}:${m} ${hr >= 12 ? 'PM' : 'AM'}`;
    } catch { return t; }
  };

  const formatDate = (d) => {
    if (!d) return 'TBA';
    try { return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch { return d; }
  };

  const handleBook = () => {
    updateBooking({ movie });
    navigate(`/booking/${movie.movie_id}`);
  };

  return (
    <div className="card group cursor-pointer hover:border-cinema-red/50 transition-all duration-300
                    hover:-translate-y-1 hover:shadow-xl hover:shadow-cinema-red/10 animate-fade-in">
      {/* Poster */}
      <div className={`relative aspect-[2/3] bg-gradient-to-b ${POSTER_COLORS[colorIdx]} overflow-hidden`}>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-60">
          <span className="text-6xl">{MOVIE_ICONS[iconIdx]}</span>
        </div>
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-cinema-red/0 group-hover:bg-cinema-red/10 transition-all duration-300" />
        {/* Rating badge */}
        <div className="absolute top-3 left-3">
          <span className="badge bg-cinema-red text-white">HD</span>
        </div>
        {/* Date badge */}
        {movie.date && (
          <div className="absolute top-3 right-3">
            <span className="badge bg-black/70 text-gray-200 backdrop-blur-sm">
              {formatDate(movie.date)}
            </span>
          </div>
        )}
        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-cinema-card to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-white text-base leading-tight group-hover:text-cinema-red transition-colors">
          {shortTitle}
        </h3>

        <div className="space-y-1.5">
          {movie.showtime && (
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <FiClock size={12} className="text-cinema-red shrink-0" />
              <span>{formatTime(movie.showtime)}</span>
            </div>
          )}
          {movie.location && (
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <FiMapPin size={12} className="text-cinema-red shrink-0" />
              <span className="truncate">{movie.location}</span>
            </div>
          )}
          {movie.date && (
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <FiCalendar size={12} className="text-cinema-red shrink-0" />
              <span>{formatDate(movie.date)}</span>
            </div>
          )}
        </div>

        <button
          onClick={handleBook}
          className="w-full btn-primary py-2.5 text-sm mt-1 flex items-center justify-center gap-2"
        >
          <MdLocalMovies size={16} />
          Book Now
        </button>
      </div>
    </div>
  );
}
