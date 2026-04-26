import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiClock, FiMapPin, FiCalendar, FiCreditCard, FiList, FiZap } from 'react-icons/fi';
import { MdLocalMovies } from 'react-icons/md';
import { fetchUserTransactions, fetchUserReservations } from '../services/api';
import { useBooking } from '../context/BookingContext';
import { PageLoader } from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const TABS = ['Upcoming', 'Past', 'All'];

export default function MyBookingsPage() {
  const { user }    = useBooking();
  const navigate    = useNavigate();
  const [tab,  setTab]          = useState('All');
  const [txns, setTxns]         = useState([]);
  const [reservations, setRes]  = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    const uid = user.user_id;
    Promise.all([
      fetchUserTransactions(uid).catch(() => ({ data: { data: [] } })),
      fetchUserReservations(uid).catch(() => ({ data: { data: [] } })),
    ]).then(([t, r]) => {
      setTxns(t.data.data || []);
      setRes(r.data.data  || []);
    }).catch(() => toast.error('Failed to load bookings'))
      .finally(() => setLoading(false));
  }, [user]);

  if (loading) return <PageLoader />;

  if (!user) {
    return (
      <div className="min-h-screen bg-cinema-black pt-20 flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <MdLocalMovies className="text-gray-700 text-7xl mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Login Required</h2>
          <p className="text-gray-500 mb-6">Sign in to view your booking history</p>
          <button onClick={() => navigate('/')} className="btn-primary">Go to Home</button>
        </div>
      </div>
    );
  }

  const today = new Date();
  const isUpcoming = (item) => {
    const d = new Date(item.trans_date || item.date || 0);
    return d >= today;
  };

  const filtered = [...txns].filter((t) => {
    if (tab === 'Upcoming') return isUpcoming(t);
    if (tab === 'Past')     return !isUpcoming(t);
    return true;
  });

  return (
    <div className="min-h-screen bg-cinema-black pt-20 pb-16">
      {/* Header */}
      <div className="bg-cinema-dark border-b border-cinema-border py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-1 h-8 bg-cinema-red rounded-full" />
            <h1 className="text-3xl font-black text-white">My Bookings</h1>
          </div>
          <p className="text-gray-500 ml-4">Logged in as <span className="text-white">{user.user_name}</span></p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label:'Total Bookings', value: txns.length, icon:'🎟️' },
            { label:'Upcoming',       value: txns.filter(isUpcoming).length, icon:'🔜' },
            { label:'Total Spent',    value: `₹${txns.reduce((s, t) => s + parseFloat(t.total_payment || 0), 0).toFixed(0)}`, icon:'💰' },
          ].map(({ label, value, icon }) => (
            <div key={label} className="card p-5 text-center">
              <div className="text-2xl mb-1">{icon}</div>
              <p className="text-2xl font-black text-white">{value}</p>
              <p className="text-gray-500 text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex bg-cinema-card border border-cinema-border rounded-xl p-1 mb-6 w-fit">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2 text-sm font-medium rounded-lg transition-all duration-200
                ${tab === t ? 'bg-cinema-red text-white' : 'text-gray-400 hover:text-white'}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Transactions list */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <MdLocalMovies className="text-gray-700 text-7xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No bookings {tab !== 'All' ? `(${tab})` : ''}</h3>
            <p className="text-gray-600 text-sm mb-6">Start booking movies to see them here</p>
            <button onClick={() => navigate('/movies')} className="btn-primary">Browse Movies</button>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((txn) => (
              <div key={txn.trans_no} className="card p-5 hover:border-cinema-red/30 transition-all duration-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-16 bg-gradient-to-b from-red-900 to-black rounded-lg flex items-center justify-center shrink-0">
                    <MdLocalMovies className="text-white text-xl" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-white font-semibold text-base">
                          {txn.reservation_name || `Reservation #${txn.res_id}`}
                        </h3>
                        <p className="text-gray-500 text-xs mt-0.5">Transaction #{txn.trans_no}</p>
                      </div>
                      <span className={`badge shrink-0 ${isUpcoming(txn)
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-gray-700 text-gray-400 border border-gray-600'}`}>
                        {isUpcoming(txn) ? '● Upcoming' : 'Past'}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {txn.trans_date && (
                        <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                          <FiCalendar size={11} className="text-cinema-red" />
                          {new Date(txn.trans_date).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}
                        </div>
                      )}
                      {txn.payment_type && (
                        <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                          <FiCreditCard size={11} className="text-cinema-red" />
                          {txn.payment_type}
                        </div>
                      )}
                      <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                        <FiZap size={11} className="text-green-400" />
                        <span className="text-green-400 font-medium">Confirmed</span>
                      </div>
                      <div className="text-cinema-red font-bold text-sm">
                        ₹{parseFloat(txn.total_payment || 0).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reservations section */}
        {reservations.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-6 bg-cinema-red rounded-full" />
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <FiList className="text-cinema-red" /> Reservations
              </h2>
            </div>
            <div className="space-y-3">
              {reservations.map((r) => (
                <div key={r.res_code} className="card p-4 flex items-center gap-4">
                  <div className="w-10 h-10 bg-cinema-red/10 border border-cinema-red/30 rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-cinema-red font-bold text-xs">#{r.res_code}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm">{r.name}</p>
                    <div className="flex items-center gap-3 mt-1">
                      {r.date && (
                        <span className="text-gray-500 text-xs flex items-center gap-1">
                          <FiCalendar size={10} />
                          {new Date(r.date).toLocaleDateString('en-IN', { day:'numeric', month:'short' })}
                        </span>
                      )}
                      {r.cinema_name && (
                        <span className="text-gray-500 text-xs flex items-center gap-1">
                          <FiMapPin size={10} /> {r.cinema_name}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="badge bg-cinema-red/20 text-cinema-red border border-cinema-red/30 shrink-0">
                    Reserved
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
