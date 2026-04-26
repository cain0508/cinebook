import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar   from './components/Navbar';
import Footer   from './components/Footer';
import HomePage      from './pages/HomePage';
import MoviesPage    from './pages/MoviesPage';
import BookingPage   from './pages/BookingPage';
import PaymentPage   from './pages/PaymentPage';
import SuccessPage   from './pages/SuccessPage';
import MyBookingsPage from './pages/MyBookingsPage';

export default function App() {
  return (
    <div className="min-h-screen bg-cinema-black flex flex-col">
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#1C1C1C', color: '#fff', border: '1px solid #2A2A2A' },
          success: { iconTheme: { primary: '#E50914', secondary: '#fff' } },
          error:   { iconTheme: { primary: '#E50914', secondary: '#fff' } },
        }}
      />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/"              element={<HomePage />} />
          <Route path="/movies"        element={<MoviesPage />} />
          <Route path="/booking/:id"   element={<BookingPage />} />
          <Route path="/payment"       element={<PaymentPage />} />
          <Route path="/success"       element={<SuccessPage />} />
          <Route path="/my-bookings"   element={<MyBookingsPage />} />
          <Route path="*" element={
            <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
              <p className="text-8xl mb-4">🎬</p>
              <h1 className="text-4xl font-black text-white mb-2">404</h1>
              <p className="text-gray-400 mb-6">This scene doesn't exist.</p>
              <a href="/" className="btn-primary">Back to Home</a>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
