import { useState } from 'react';
import { FiX, FiUser, FiPhone, FiMail, FiLock } from 'react-icons/fi';
import { MdLocalMovies } from 'react-icons/md';
import toast from 'react-hot-toast';
import { createUser } from '../services/api';
import { useBooking } from '../context/BookingContext';
import { Spinner } from './LoadingSpinner';

export default function LoginModal({ isOpen, onClose }) {
  const { setUser } = useBooking();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ user_name: '', user_number: '', user_age: '', user_address: '' });

  if (!isOpen) return null;

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === 'login') {
      // Simulate local login (no auth endpoint — use stored user or create)
      const stored = localStorage.getItem('cinema_user');
      if (stored) {
        setUser(JSON.parse(stored));
        toast.success('Welcome back!');
        onClose();
      } else {
        toast.error('No account found. Please register.');
        setMode('register');
      }
      return;
    }
    // Register
    if (!form.user_name || !form.user_number) {
      return toast.error('Name and phone are required');
    }
    setLoading(true);
    try {
      const res = await createUser(form);
      const newUser = { ...form, user_id: res.data.data.user_id };
      setUser(newUser);
      toast.success('Account created! Welcome 🎬');
      onClose();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="glass bg-cinema-dark border border-cinema-border rounded-2xl w-full max-w-md p-8 animate-slide-up">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cinema-red rounded-lg flex items-center justify-center glow-red">
              <MdLocalMovies className="text-white text-base" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {mode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-xs text-gray-500">
                {mode === 'login' ? 'Sign in to your account' : 'Join CineBook today'}
              </p>
            </div>
          </div>
          <button onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all">
            <FiX size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-cinema-card rounded-lg p-1 mb-6">
          {['login','register'].map((m) => (
            <button key={m} onClick={() => setMode(m)}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all duration-200 capitalize
                ${mode === m ? 'bg-cinema-red text-white shadow' : 'text-gray-400 hover:text-white'}`}>
              {m === 'login' ? 'Sign In' : 'Register'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input name="user_name" value={form.user_name} onChange={handleChange}
              placeholder="Full Name" required
              className="input-field pl-10" />
          </div>
          <div className="relative">
            <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input name="user_number" value={form.user_number} onChange={handleChange}
              placeholder="Phone Number" required
              className="input-field pl-10" />
          </div>
          {mode === 'register' && (
            <>
              <input name="user_age" type="number" value={form.user_age} onChange={handleChange}
                placeholder="Age (optional)"
                className="input-field" />
              <input name="user_address" value={form.user_address} onChange={handleChange}
                placeholder="Address (optional)"
                className="input-field" />
            </>
          )}

          <button type="submit" disabled={loading}
            className="w-full btn-primary flex items-center justify-center gap-2 mt-2">
            {loading ? <Spinner size="sm" /> : null}
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-4">
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            className="text-cinema-red hover:underline font-medium">
            {mode === 'login' ? 'Register' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
}
