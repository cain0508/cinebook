import { createContext, useContext, useState, useEffect } from 'react';

const BookingContext = createContext(null);

export const BookingProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cinema_user')) || null; }
    catch { return null; }
  });
  const [booking, setBooking] = useState({
    movie:       null,
    cinema:      null,
    seats:       [],
    ticketCount: 1,
    totalPrice:  0,
    userData:    null,
    paymentType: '',
    reservationId: null,
  });
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (user) localStorage.setItem('cinema_user', JSON.stringify(user));
    else localStorage.removeItem('cinema_user');
  }, [user]);

  const updateBooking = (patch) => setBooking((prev) => ({ ...prev, ...patch }));
  const resetBooking  = ()     => setBooking({ movie: null, cinema: null, seats: [], ticketCount: 1, totalPrice: 0, userData: null, paymentType: '', reservationId: null });
  const logout = () => { setUser(null); resetBooking(); };

  return (
    <BookingContext.Provider value={{ user, setUser, booking, updateBooking, resetBooking, logout, darkMode, setDarkMode }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
};
