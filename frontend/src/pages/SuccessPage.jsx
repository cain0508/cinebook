import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiDownload, FiHome, FiCheck, FiCalendar, FiMapPin, FiClock } from 'react-icons/fi';
import { MdLocalMovies } from 'react-icons/md';
import { QRCodeSVG } from 'qrcode.react';
import { useBooking } from '../context/BookingContext';
import toast from 'react-hot-toast';

export default function SuccessPage() {
  const navigate = useNavigate();
  const { booking, resetBooking } = useBooking();
  const ticketRef = useRef(null);

  const reservationId = booking.reservationId || 'N/A';
  const ticketData = JSON.stringify({
    reservation: reservationId,
    movie: booking.movie?.description,
    seats: booking.seats,
  });

  useEffect(() => {
    if (!booking.movie) navigate('/movies');
    // Confetti-like effect via CSS
  }, []);

  const formatTime = (t) => {
    if (!t) return 'TBA';
    const [h, m] = t.split(':');
    const hr = parseInt(h, 10);
    return `${hr > 12 ? hr - 12 : hr}:${m} ${hr >= 12 ? 'PM' : 'AM'}`;
  };

  const handleDownload = () => {
    toast.success('Ticket saved! (Print page for PDF)');
    window.print();
  };

  const handleGoHome = () => { resetBooking(); navigate('/'); };

  if (!booking.movie) return null;

  return (
    <div className="min-h-screen bg-cinema-black pt-20 pb-16 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center animate-bounce-in">

        {/* Success icon */}
        <div className="relative inline-flex items-center justify-center mb-8">
          <div className="w-28 h-28 rounded-full bg-cinema-red/10 border-2 border-cinema-red animate-pulse-red
            flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-cinema-red flex items-center justify-center">
              <FiCheck className="text-white" size={40} strokeWidth={3} />
            </div>
          </div>
          {/* Sparkles */}
          {['top-0 right-4','top-3 left-0','bottom-4 right-0','-bottom-2 left-4'].map((pos, i) => (
            <div key={i} className={`absolute ${pos} text-cinema-red animate-ping`}
              style={{ animationDelay: `${i * 200}ms`, animationDuration: '1.5s' }}>
              ✦
            </div>
          ))}
        </div>

        <h1 className="text-4xl font-black text-white mb-2">Booking Confirmed!</h1>
        <p className="text-gray-400 mb-8">Your ticket has been booked successfully. Enjoy the show! 🎬</p>

        {/* Ticket Card */}
        <div ref={ticketRef} className="bg-cinema-card border border-cinema-border rounded-2xl overflow-hidden mb-6 text-left">
          {/* Ticket header */}
          <div className="bg-cinema-red p-5 flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <MdLocalMovies className="text-white text-xl" />
            </div>
            <div>
              <p className="text-white/70 text-xs uppercase tracking-widest">CineBook Ticket</p>
              <p className="text-white font-bold text-sm">#{reservationId}</p>
            </div>
          </div>

          {/* Dashed divider */}
          <div className="relative">
            <div className="border-t border-dashed border-cinema-border mx-4" />
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-cinema-black rounded-full border border-cinema-border" />
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-cinema-black rounded-full border border-cinema-border" />
          </div>

          {/* Ticket body */}
          <div className="p-6 space-y-4">
            <div>
              <p className="text-gray-500 text-xs mb-1">MOVIE</p>
              <p className="text-white font-semibold text-base">{booking.movie?.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500 text-xs mb-1 flex items-center gap-1"><FiCalendar size={10} /> DATE</p>
                <p className="text-white text-sm font-medium">
                  {booking.movie?.date
                    ? new Date(booking.movie.date).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })
                    : 'TBA'}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 flex items-center gap-1"><FiClock size={10} /> SHOWTIME</p>
                <p className="text-white text-sm font-medium">{formatTime(booking.movie?.showtime)}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 flex items-center gap-1"><FiMapPin size={10} /> CINEMA</p>
                <p className="text-white text-sm font-medium">{booking.cinema?.cinema_name || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1">SEATS</p>
                <p className="text-cinema-red text-sm font-bold">{booking.seats?.join(', ') || 'N/A'}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500 text-xs mb-1">GUEST</p>
                <p className="text-white text-sm">{booking.userData?.name || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1">PAYMENT</p>
                <p className="text-green-400 text-sm font-medium">✓ {booking.paymentType} · ₹{booking.totalPrice}</p>
              </div>
            </div>
          </div>

          {/* Dashed divider */}
          <div className="relative">
            <div className="border-t border-dashed border-cinema-border mx-4" />
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-cinema-black rounded-full border border-cinema-border" />
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-cinema-black rounded-full border border-cinema-border" />
          </div>

          {/* QR Code */}
          <div className="p-6 flex flex-col items-center gap-2">
            <div className="bg-white p-3 rounded-xl">
              <QRCodeSVG value={ticketData} size={100} />
            </div>
            <p className="text-gray-600 text-xs">Scan at entry gate</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={handleDownload}
            className="btn-outline flex-1 flex items-center justify-center gap-2 py-3">
            <FiDownload size={16} /> Download Ticket
          </button>
          <button onClick={handleGoHome}
            className="btn-primary flex-1 flex items-center justify-center gap-2 py-3">
            <FiHome size={16} /> Back to Home
          </button>
        </div>

        <p className="text-gray-600 text-xs mt-5">
          A confirmation has been noted · Reservation #{reservationId}
        </p>
      </div>
    </div>
  );
}
