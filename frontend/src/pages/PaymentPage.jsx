import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiPhone, FiMail, FiChevronRight, FiChevronLeft, FiShield } from 'react-icons/fi';
import { MdLocalMovies } from 'react-icons/md';
import { useBooking } from '../context/BookingContext';
import { createReservation, createTransaction } from '../services/api';
import { Spinner } from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const PAYMENT_METHODS = [
  { id: 'UPI',         label: 'UPI',         icon: '📱', desc: 'Google Pay, PhonePe, BHIM' },
  { id: 'Card',        label: 'Card',        icon: '💳', desc: 'Visa, Mastercard, RuPay' },
  { id: 'NetBanking',  label: 'Net Banking', icon: '🏦', desc: 'All major banks' },
];

export default function PaymentPage() {
  const navigate = useNavigate();
  const { booking, updateBooking, user, resetBooking } = useBooking();

  const [form, setForm]         = useState({
    name:    user?.user_name   || '',
    phone:   user?.user_number || '',
    email:   '',
    upiId:   '',
    cardNo:  '',
    cardExp: '',
    cardCvv: '',
    bank:    '',
  });
  const [payMethod, setPayMethod] = useState('');
  const [loading,   setLoading]   = useState(false);

  if (!booking.movie || !booking.cinema) {
    return (
      <div className="min-h-screen bg-cinema-black flex items-center justify-center pt-20">
        <div className="text-center">
          <MdLocalMovies className="text-gray-700 text-7xl mx-auto mb-4" />
          <p className="text-gray-400 mb-4">No booking in progress</p>
          <button onClick={() => navigate('/movies')} className="btn-primary">Browse Movies</button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleConfirm = async () => {
    if (!form.name || !form.phone) return toast.error('Name and phone are required');
    if (!payMethod) return toast.error('Please select a payment method');
    if (payMethod === 'UPI'  && !form.upiId)  return toast.error('Enter UPI ID');
    if (payMethod === 'Card' && (!form.cardNo || !form.cardExp || !form.cardCvv)) return toast.error('Enter complete card details');
    if (payMethod === 'NetBanking' && !form.bank) return toast.error('Select your bank');

    setLoading(true);
    try {
      // 1. Create reservation
      const resPayload = {
        name:      form.name,
        cont_num:  form.phone,
        user_id:   user?.user_id || 1,
        cinema_id: booking.cinema?.cinema_id || null,
      };
      const resRes = await createReservation(resPayload);
      const res_code = resRes.data.data.res_code;

      // 2. Create transaction
      const movieDate = booking.movie?.date
        ? String(booking.movie.date).split('T')[0]   // '2026-05-04T18:30:00.000Z' → '2026-05-04'
        : null;
      const txPayload = {
        user_id:       user?.user_id || 1,
        res_id:        res_code,
        total_payment: booking.totalPrice,
        payment_type:  payMethod,
        start_date:    movieDate,
        end_date:      movieDate,
      };
      await createTransaction(txPayload);

      updateBooking({ reservationId: res_code, userData: form, paymentType: payMethod });
      toast.success('Payment successful! 🎉');
      navigate('/success');
    } catch (err) {
      toast.error(err.message || 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cinema-black pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Progress */}
        <div className="flex items-center gap-2 mb-10">
          {['Select Movie','Choose Seats','Payment'].map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`flex items-center gap-1.5 text-sm ${i === 2 ? 'text-cinema-red font-semibold' : 'text-gray-600'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                  ${i < 2 ? 'bg-cinema-red text-white' : i === 2 ? 'bg-cinema-red text-white' : 'bg-cinema-card text-gray-600 border border-cinema-border'}`}>
                  {i < 2 ? '✓' : i + 1}
                </div>
                <span className="hidden sm:block">{step}</span>
              </div>
              {i < 2 && <div className="flex-1 h-px bg-cinema-red/40 w-8" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left: Form */}
          <div className="lg:col-span-2 space-y-6">

            {/* Contact Info */}
            <div className="card p-6">
              <h2 className="text-white font-semibold text-lg mb-5 flex items-center gap-2">
                <FiUser className="text-cinema-red" /> Contact Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-xs mb-1.5 block">Full Name *</label>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                    <input name="name" value={form.name} onChange={handleChange}
                      placeholder="John Doe" className="input-field pl-9" />
                  </div>
                </div>
                <div>
                  <label className="text-gray-400 text-xs mb-1.5 block">Phone Number *</label>
                  <div className="relative">
                    <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                    <input name="phone" value={form.phone} onChange={handleChange}
                      placeholder="+91 98765 43210" className="input-field pl-9" />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-gray-400 text-xs mb-1.5 block">Email (for ticket)</label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                    <input name="email" type="email" value={form.email} onChange={handleChange}
                      placeholder="you@example.com" className="input-field pl-9" />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="card p-6">
              <h2 className="text-white font-semibold text-lg mb-5 flex items-center gap-2">
                💳 Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                {PAYMENT_METHODS.map((pm) => (
                  <button key={pm.id} onClick={() => setPayMethod(pm.id)}
                    className={`p-4 rounded-xl border text-left transition-all duration-200
                      ${payMethod === pm.id
                        ? 'border-cinema-red bg-cinema-red/10'
                        : 'border-cinema-border hover:border-gray-500'}`}>
                    <div className="text-2xl mb-2">{pm.icon}</div>
                    <p className={`font-medium text-sm ${payMethod === pm.id ? 'text-white' : 'text-gray-300'}`}>{pm.label}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{pm.desc}</p>
                  </button>
                ))}
              </div>

              {/* Dynamic fields */}
              {payMethod === 'UPI' && (
                <div className="animate-slide-up">
                  <label className="text-gray-400 text-xs mb-1.5 block">UPI ID</label>
                  <input name="upiId" value={form.upiId} onChange={handleChange}
                    placeholder="yourname@upi" className="input-field" />
                </div>
              )}
              {payMethod === 'Card' && (
                <div className="space-y-4 animate-slide-up">
                  <div>
                    <label className="text-gray-400 text-xs mb-1.5 block">Card Number</label>
                    <input name="cardNo" value={form.cardNo} onChange={handleChange}
                      placeholder="1234 5678 9012 3456" maxLength={19} className="input-field" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-400 text-xs mb-1.5 block">Expiry</label>
                      <input name="cardExp" value={form.cardExp} onChange={handleChange}
                        placeholder="MM/YY" maxLength={5} className="input-field" />
                    </div>
                    <div>
                      <label className="text-gray-400 text-xs mb-1.5 block">CVV</label>
                      <input name="cardCvv" value={form.cardCvv} onChange={handleChange}
                        placeholder="•••" maxLength={4} type="password" className="input-field" />
                    </div>
                  </div>
                </div>
              )}
              {payMethod === 'NetBanking' && (
                <div className="animate-slide-up">
                  <label className="text-gray-400 text-xs mb-1.5 block">Select Bank</label>
                  <select name="bank" value={form.bank} onChange={handleChange} className="input-field">
                    <option value="">Choose your bank</option>
                    {['SBI','HDFC','ICICI','Axis','Kotak','PNB','Yes Bank'].map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={() => navigate(-1)} className="btn-outline flex items-center justify-center gap-2">
                <FiChevronLeft /> Back
              </button>
              <button onClick={handleConfirm} disabled={loading}
                className="btn-primary flex-1 flex items-center justify-center gap-2 py-3.5">
                {loading ? <Spinner size="sm" /> : '🔒'}
                {loading ? 'Processing…' : `Confirm & Pay ₹${booking.totalPrice}`}
              </button>
            </div>

            <p className="text-gray-600 text-xs text-center flex items-center justify-center gap-1">
              <FiShield size={12} /> Your payment is secured with 256-bit SSL encryption
            </p>
          </div>

          {/* Right: Order summary */}
          <div className="card p-6 h-fit space-y-4">
            <h2 className="text-white font-semibold">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Movie</span>
                <span className="text-white text-right max-w-[55%] text-xs leading-tight">{booking.movie?.description}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Cinema</span>
                <span className="text-white text-xs">{booking.cinema?.cinema_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Seats</span>
                <span className="text-cinema-red">{booking.seats?.join(', ') || '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Tickets</span>
                <span className="text-white">× {booking.ticketCount}</span>
              </div>
            </div>
            <div className="border-t border-cinema-border pt-4">
              <div className="flex justify-between font-bold">
                <span className="text-white">Total</span>
                <span className="text-cinema-red text-xl">₹{booking.totalPrice}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
