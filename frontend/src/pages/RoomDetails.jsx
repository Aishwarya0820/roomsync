import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    API.get(`/rooms/${id}`)
      .then((res) => {
        setRoom(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const bookRoom = async () => {
    try {
      await API.post("/bookings", { roomId: id });
      alert("Booking request sent successfully!");
      navigate("/my-bookings");
    } catch (err) {
      if (err.response?.status === 401) {
        alert("Please login first to book a room.");
        navigate("/login");
      } else {
        alert(err.response?.data?.message || "Failed to send request");
      }
    }
  };

  const handleSaveToWatchlist = async () => {
    try {
      await API.post(`/users/watchlist/add/${id}`);
      setIsSaved(true);
      alert("Room added to watchlist!");
    } catch (err) {
      if (err.response?.status === 401) {
        alert("Please login first to save a room.");
        navigate("/login");
      } else {
        alert("Failed to save to watchlist.");
      }
    }
  };

  if (loading) return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-500"></div></div>;
  if (!room) return <div className="text-center mt-20 text-2xl font-bold text-gray-700">Room not found</div>;

  // Combine single image and images array for gallery
  const allImages = room.images && room.images.length > 0 ? room.images : [room.image || "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Top Banner / Breadcrumb area could go here */}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100">

          <div className="flex flex-col lg:flex-row">
            {/* Left: Image Gallery */}
            <div className="w-full lg:w-3/5 p-6 border-b lg:border-b-0 lg:border-r border-gray-100">
              <div className="relative rounded-2xl overflow-hidden mb-4 shadow-sm h-80 md:h-[450px]">
                <img
                  src={allImages[activeImage]}
                  alt={room.title}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
                {!room.available && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                    Unavailable
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {allImages.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-orange-500 shadow-md scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`}
                    >
                      <img src={img} alt={`thumbnail ${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Info & Booking */}
            <div className="w-full lg:w-2/5 p-8 lg:p-10 flex flex-col">
              <div className="mb-6 flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-2 text-sm text-gray-500 font-medium">
                    <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full">{room.genderPreference === 'Any' ? 'Co-ed' : `${room.genderPreference} Only`}</span>
                    <span>📍 {room.location || room.city}</span>
                  </div>
                  <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight mb-2">{room.title}</h1>
                  <p className="text-gray-500 text-lg">{room.city}</p>
                </div>
                <button 
                  onClick={handleSaveToWatchlist}
                  className={`p-3 rounded-full border-2 transition-all shadow-sm flex items-center justify-center ${isSaved ? 'bg-red-50 border-red-100 text-red-500' : 'bg-white border-gray-100 text-gray-400 hover:text-red-500 hover:border-red-100'}`}
                  title="Save to Watchlist"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={isSaved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>

              <div className="bg-orange-50 rounded-2xl p-6 mb-8 flex items-center justify-between border border-orange-100">
                <div>
                  <p className="text-orange-600 font-bold text-sm uppercase tracking-wider mb-1">Monthly Rent</p>
                  <p className="text-4xl font-black text-gray-900">₹{room.rent}</p>
                </div>
              </div>

              <div className="mb-8 flex-grow">
                <h2 className="text-xl font-bold text-gray-900 mb-4">About this Property</h2>
                <p className="text-gray-600 leading-relaxed">
                  {room.description || "A beautiful and well-maintained property ready for moving in. Features include regular cleaning, secure neighborhood, and proximity to major transit routes."}
                </p>
              </div>

              {/* Amenities */}
              {room.amenities && room.amenities.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Amenities</h2>
                  <div className="flex flex-wrap gap-3">
                    {room.amenities.map((amenity, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2">
                        ✓ {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-auto">
                <button
                  onClick={bookRoom}
                  disabled={!room.available}
                  className={`w-full py-4 px-8 rounded-2xl font-bold text-lg shadow-lg transition-all flex justify-center items-center gap-2
                    ${room.available
                      ? 'bg-orange-500 hover:bg-orange-600 text-white hover:shadow-orange-500/30 hover:-translate-y-1'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                >
                  {room.available ? 'Request to Book' : 'Currently Unavailable'}
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default RoomDetails;