import { Link } from "react-router-dom";

function PromoBanner() {
  return (
    <div className="bg-[#f6f2ee] px-6 md:px-20 py-10">
      <div className="bg-orange-500 rounded-3xl overflow-hidden shadow-lg relative flex flex-col md:flex-row items-center justify-between p-10 md:p-16 text-white">
        
        <div className="z-10 md:w-1/2">
          <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-sm tracking-wide mb-4">
            LIMITED TIME OFFER
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
            Get 5% Discount on PGs & Hostels
          </h2>
          <p className="text-orange-100 text-lg mb-8">
            Book your ideal PG or Hostel today and enjoy exclusive savings on your first month's rent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/search" className="bg-white text-orange-600 font-bold px-8 py-4 rounded-full text-center hover:bg-orange-50 transition-colors shadow-md">
              Browse Listings
            </Link>
          </div>
        </div>

        <div className="hidden md:flex flex-col gap-4 mt-8 md:mt-0 z-10 bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/20">
          <div className="flex items-center gap-4">
            <div className="bg-white text-orange-500 w-10 h-10 rounded-full flex items-center justify-center font-bold">✓</div>
            <p className="font-medium text-lg">Instant Savings</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white text-orange-500 w-10 h-10 rounded-full flex items-center justify-center font-bold">✓</div>
            <p className="font-medium text-lg">Verified Listings</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white text-orange-500 w-10 h-10 rounded-full flex items-center justify-center font-bold">✓</div>
            <p className="font-medium text-lg">Save up to ₹1,500</p>
          </div>
        </div>

        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-orange-400 opacity-50 rounded-full blur-2xl translate-y-1/2"></div>
      </div>
    </div>
  );
}

export default PromoBanner;
