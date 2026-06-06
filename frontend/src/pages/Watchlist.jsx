import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Watchlist() {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const fetchWatchlist = async () => {
    try {
      const res = await API.get("/users/watchlist");
      setWatchlist(res.data.watchlist || []);
    } catch (err) {
      console.error("Failed to fetch watchlist:", err);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWatchlist = async (roomId) => {
    try {
      await API.delete(`/users/watchlist/remove/${roomId}`);
      setWatchlist(watchlist.filter(room => room._id !== roomId));
    } catch (err) {
      console.error("Failed to remove from watchlist:", err);
    }
  };

  if (loading) return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-500"></div></div>;

  return (
    <div className="bg-[#f6f2ee] min-h-screen py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">My Watchlist</h1>
        <p className="text-gray-500 mb-10">Rooms and properties you have saved for later.</p>

        {watchlist.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl shadow-sm text-center">
            <div className="text-6xl mb-4">❤️</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Your watchlist is empty</h3>
            <p className="text-gray-500 mb-6">Start exploring properties and click the heart icon to save them here.</p>
            <Link to="/search" className="bg-orange-500 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition-colors">
              Explore Rooms
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {watchlist.map((room) => (
              <div key={room._id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg overflow-hidden transition-all group flex flex-col h-full relative">
                <Link to={`/rooms/${room._id}`}>
                  <div className="relative">
                    <img
                      src={room.image || "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"}
                      alt={room.title}
                      className="h-56 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs px-3 py-1.5 rounded-full font-bold shadow-sm">
                      ₹{room.rent} <span className="font-normal text-gray-500">/ mo</span>
                    </div>
                  </div>
                </Link>
                <button 
                  onClick={() => removeFromWatchlist(room._id)}
                  className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md text-red-500 hover:text-red-600 hover:scale-110 transition-transform z-10"
                  title="Remove from Watchlist"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="font-bold text-xl text-gray-800 line-clamp-1 mb-1">{room.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">📍 {room.city}</p>
                  <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                    <span className="bg-gray-100 px-3 py-1 rounded-full">{room.category || 'Room'}</span>
                    <span className="text-orange-500 font-medium">View Details →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Watchlist;
