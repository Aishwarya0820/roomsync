import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="w-full bg-[#f6f2ee] px-6 md:px-16 py-4 flex items-center justify-between shadow-sm">

      {/* LEFT LOGO */}
      <Link to="/" className="flex items-center gap-2">
        <div className="w-5 h-5 bg-orange-500 rounded-full"></div>
        <h1 className="font-bold text-lg text-gray-800 tracking-tight hover:text-orange-600 transition-colors">UrbanStay</h1>
      </Link>

      {/* CENTER MENU */}
      <div className="hidden md:flex gap-8 text-gray-600 font-medium">
        <Link to="/" className="hover:text-orange-500 transition-colors">Home</Link>
        <Link to="/search" className="hover:text-orange-500 transition-colors">PGs</Link>
        <Link to="/about" className="hover:text-orange-500 transition-colors">About</Link>
        <Link to="/contact" className="hover:text-orange-500 transition-colors">Contact</Link>
      </div>

      {/* RIGHT BUTTONS */}
      <div className="flex items-center gap-4">
        <Link to="/watchlist" className="text-gray-600 hover:text-red-500 transition-colors hidden sm:block" title="Watchlist">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </Link>
        <Link to="/login" className="text-gray-600 font-medium hover:text-orange-500 transition-colors hidden sm:block">Login</Link>
        <Link to="/signup" className="border-2 border-orange-500 text-orange-500 hover:bg-orange-50 px-4 py-1.5 rounded-full font-medium transition-colors hidden md:block">
          List Property
        </Link>
        <Link to="/signup" className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full transition-all hover:shadow-md font-medium">
          Sign Up
        </Link>
      </div>

    </div>
  );
}

export default Navbar;