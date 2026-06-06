import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Featured() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/rooms")
      .then((res) => {
        // Handle the backend's standard response format
        setRooms(res.data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch rooms", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-[#efe6dc] px-6 md:px-16 py-16">
      <h2 className="text-3xl font-bold text-center">Featured Curations</h2>
      <p className="text-center text-gray-500 mt-2 max-w-xl mx-auto">
        Premium living spaces hand-picked for their location, comfort, and verified amenities.
      </p>

      {loading ? (
        <div className="text-center mt-10">Loading rooms...</div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {rooms.map((room) => (
            <Link to={`/rooms/${room._id}`} key={room._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="relative">
                <img
                  src={room.image || "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"}
                  alt={room.title}
                  className="h-52 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-yellow-300 text-sm px-3 py-1 rounded-full font-semibold">
                  ₹{room.rent}/mo
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg">{room.title}</h3>
                <p className="text-gray-500 text-sm mt-1">📍 {room.city}</p>
              </div>
            </Link>
          ))}
          {rooms.length === 0 && (
            <div className="col-span-3 text-center text-gray-500">No rooms found.</div>
          )}
        </div>
      )}
    </div>
  );
}

export default Featured;