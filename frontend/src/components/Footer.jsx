import { Link } from 'react-router-dom';
import { MdLocalMovies } from 'react-icons/md';
import { FiGithub, FiInstagram, FiTwitter, FiMail } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-cinema-dark border-t border-cinema-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-cinema-red rounded-lg flex items-center justify-center glow-red">
                <MdLocalMovies className="text-white text-xl" />
              </div>
              <span className="text-white font-bold text-lg">
                Cine<span className="text-gradient">Book</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Your premium destination for booking movie tickets. Enjoy the best cinema experience with ease.
            </p>
            <div className="flex gap-3 mt-5">
              {[FiTwitter, FiInstagram, FiGithub, FiMail].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-lg bg-cinema-card border border-cinema-border
                  flex items-center justify-center text-gray-400 hover:text-cinema-red hover:border-cinema-red
                  transition-all duration-200">
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[['Home','/'],['Movies','/movies'],['My Bookings','/my-bookings']].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-gray-500 text-sm hover:text-cinema-red transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {['Help Center','Contact Us','Terms of Service','Privacy Policy'].map((item) => (
                <li key={item}>
                  <span className="text-gray-500 text-sm hover:text-cinema-red transition-colors cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-cinema-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-sm">© {new Date().getFullYear()} CineBook. All rights reserved.</p>
          <p className="text-gray-600 text-xs">Built with ❤️ for movie lovers</p>
        </div>
      </div>
    </footer>
  );
}
