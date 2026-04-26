import { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiGrid, FiList } from 'react-icons/fi';
import { MdLocalMovies } from 'react-icons/md';
import { fetchMovies } from '../services/api';
import MovieCard from '../components/MovieCard';
import { MovieCardSkeleton } from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

export default function MoviesPage() {
  const [movies, setMovies]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState('');
  const [location, setLocation] = useState('');
  const [view,    setView]    = useState('grid'); // 'grid' | 'list'
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    fetchMovies()
      .then((r) => {
        const data = r.data.data || [];
        setMovies(data);
        const locs = [...new Set(data.map((m) => m.location).filter(Boolean))];
        setLocations(locs);
      })
      .catch(() => toast.error('Failed to load movies'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = movies.filter((m) => {
    const matchSearch   = (m.description || '').toLowerCase().includes(search.toLowerCase());
    const matchLocation = !location || m.location === location;
    return matchSearch && matchLocation;
  });

  return (
    <div className="min-h-screen bg-cinema-black pt-20">
      {/* Page header */}
      <div className="bg-cinema-dark border-b border-cinema-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-8 bg-cinema-red rounded-full" />
            <h1 className="text-3xl md:text-4xl font-black text-white">Movies</h1>
          </div>
          <p className="text-gray-500 ml-4">
            {loading ? 'Loading…' : `${filtered.length} movie${filtered.length !== 1 ? 's' : ''} available`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input
              type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search movies…"
              className="input-field pl-10"
            />
          </div>
          <div className="relative">
            <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <select value={location} onChange={(e) => setLocation(e.target.value)}
              className="input-field pl-10 pr-10 appearance-none min-w-[160px]">
              <option value="">All Locations</option>
              {locations.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          {/* View toggle */}
          <div className="flex bg-cinema-card border border-cinema-border rounded-lg p-1 gap-1">
            <button onClick={() => setView('grid')}
              className={`p-2 rounded transition-all ${view === 'grid' ? 'bg-cinema-red text-white' : 'text-gray-400 hover:text-white'}`}>
              <FiGrid size={16} />
            </button>
            <button onClick={() => setView('list')}
              className={`p-2 rounded transition-all ${view === 'list' ? 'bg-cinema-red text-white' : 'text-gray-400 hover:text-white'}`}>
              <FiList size={16} />
            </button>
          </div>
        </div>

        {/* Active filters */}
        {(search || location) && (
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            <span className="text-gray-500 text-sm">Filters:</span>
            {search && (
              <span className="badge bg-cinema-red/20 text-cinema-red border border-cinema-red/30 gap-1">
                "{search}" <button onClick={() => setSearch('')} className="ml-1 hover:text-white">×</button>
              </span>
            )}
            {location && (
              <span className="badge bg-cinema-red/20 text-cinema-red border border-cinema-red/30">
                {location} <button onClick={() => setLocation('')} className="ml-1 hover:text-white">×</button>
              </span>
            )}
            <button onClick={() => { setSearch(''); setLocation(''); }}
              className="text-xs text-gray-500 hover:text-cinema-red transition-colors">
              Clear all
            </button>
          </div>
        )}

        {/* Grid / List */}
        {loading ? (
          <div className={`grid gap-4 ${view === 'grid'
            ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
            {Array(10).fill(0).map((_, i) => <MovieCardSkeleton key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <MdLocalMovies className="text-gray-700 text-7xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No movies found</h3>
            <p className="text-gray-600 text-sm">
              {movies.length === 0
                ? 'Make sure your backend is running on http://localhost:5000'
                : 'Try adjusting your search filters'}
            </p>
          </div>
        ) : (
          <div className={`grid gap-4 ${view === 'grid'
            ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
            {filtered.map((m) => <MovieCard key={m.movie_id} movie={m} />)}
          </div>
        )}
      </div>
    </div>
  );
}
