import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiFilm, FiMenu, FiX, FiUser, FiLogOut, FiSun, FiMoon } from 'react-icons/fi';
import { MdLocalMovies } from 'react-icons/md';
import { useBooking } from '../context/BookingContext';
import LoginModal from './LoginModal';

const NavLink = ({ to, children, onClick }) => {
  const { pathname } = useLocation();
  const active = pathname === to;
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`relative px-1 py-2 text-sm font-medium transition-colors duration-200 group
        ${active ? 'text-cinema-red' : 'text-gray-300 hover:text-white'}`}
    >
      {children}
      <span className={`absolute -bottom-1 left-0 h-0.5 bg-cinema-red transition-all duration-300
        ${active ? 'w-full' : 'w-0 group-hover:w-full'}`} />
    </Link>
  );
};

export default function Navbar() {
  const { user, logout, darkMode, setDarkMode } = useBooking();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled]  = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? 'bg-cinema-black/95 backdrop-blur-md shadow-lg shadow-black/50 border-b border-cinema-border' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-cinema-red rounded-lg flex items-center justify-center
                             group-hover:bg-cinema-red-dark transition-colors duration-200 glow-red">
                <MdLocalMovies className="text-white text-xl" />
              </div>
              <span className="text-white font-bold text-lg hidden sm:block">
                Cine<span className="text-gradient">Book</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/movies">Movies</NavLink>
              <NavLink to="/my-bookings">My Bookings</NavLink>
            </div>

            {/* Right actions */}
            <div className="hidden md:flex items-center gap-3">
              <button onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
              </button>
              {user ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-300 flex items-center gap-1.5">
                    <FiUser size={14} /> {user.user_name}
                  </span>
                  <button onClick={handleLogout}
                    className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-cinema-red transition-colors">
                    <FiLogOut size={14} /> Logout
                  </button>
                </div>
              ) : (
                <button onClick={() => setLoginOpen(true)} className="btn-primary py-2 px-4 text-sm">
                  Login
                </button>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-cinema-dark border-t border-cinema-border animate-fade-in">
            <div className="px-4 py-4 flex flex-col gap-4">
              <NavLink to="/"           onClick={() => setMenuOpen(false)}>Home</NavLink>
              <NavLink to="/movies"     onClick={() => setMenuOpen(false)}>Movies</NavLink>
              <NavLink to="/my-bookings" onClick={() => setMenuOpen(false)}>My Bookings</NavLink>
              <div className="border-t border-cinema-border pt-3">
                {user ? (
                  <div className="flex flex-col gap-2">
                    <span className="text-sm text-gray-300">👤 {user.user_name}</span>
                    <button onClick={() => { handleLogout(); setMenuOpen(false); }}
                      className="text-sm text-cinema-red text-left">Logout</button>
                  </div>
                ) : (
                  <button onClick={() => { setLoginOpen(true); setMenuOpen(false); }} className="btn-primary text-sm">
                    Login
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
