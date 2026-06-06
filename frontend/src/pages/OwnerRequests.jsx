import { useEffect, useState } from "react";
import API from "../services/api";

function OwnerRequests() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await API.get("/bookings/owner");
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/bookings/${id}`, { status });
      fetchBookings(); // Refresh list after update
    } catch (err) {
      alert("Failed to update status");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10 bg-white rounded-xl shadow-md">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Booking Requests</h2>
      {loading ? (
        <p>Loading...</p>
      ) : bookings.length === 0 ? (
        <p className="text-gray-500">No requests for your rooms yet.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b._id} className="p-4 border rounded-lg flex items-center justify-between shadow-sm">
              <div>
                <h3 className="font-bold text-xl">{b.room?.title}</h3>
                <p className="text-gray-600">Requested by: <span className="font-medium">{b.user?.name}</span> ({b.user?.email})</p>
                <p className="text-sm mt-1">
                  Status: 
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold
                    ${b.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                      b.status === 'approved' ? 'bg-green-100 text-green-800' : 
                      'bg-red-100 text-red-800'}`}>
                    {b.status.toUpperCase()}
                  </span>
                </p>
              </div>
              
              {b.status === 'pending' && (
                <div className="flex gap-2">
                  <button 
                    onClick={() => updateStatus(b._id, 'approved')}
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors">
                    Approve
                  </button>
                  <button 
                    onClick={() => updateStatus(b._id, 'rejected')}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors">
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OwnerRequests;
