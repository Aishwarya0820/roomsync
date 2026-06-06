import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/bookings/my")
      .then((res) => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center mt-20 text-gray-600">Loading bookings...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">My Requests</h2>
      
      {bookings.length === 0 ? (
        <div className="text-center p-10 bg-gray-50 rounded-xl">
          <p className="text-gray-500 mb-4">You haven't requested any rooms yet.</p>
          <Link to="/" className="text-orange-500 font-medium hover:underline">Explore Rooms</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <Link to={`/rooms/${b.room?._id}`} key={b._id} className="block bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{b.room?.title || "Unknown Room"}</h3>
                  <p className="text-gray-500 text-sm mt-1">📍 {b.room?.city}</p>
                </div>
                <div className="text-right">
                  <span className={`px-4 py-2 rounded-full text-sm font-bold shadow-sm
                    ${b.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                      b.status === 'approved' ? 'bg-green-100 text-green-700' : 
                      'bg-red-100 text-red-700'}`}>
                    {b.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;