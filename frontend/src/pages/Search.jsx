import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import API from "../services/api";

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [rent, setRent] = useState(searchParams.get("rent") || "");
  const [gender, setGender] = useState(searchParams.get("gender") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");

  useEffect(() => {
    // Fetch rooms based on search params
    const fetchRooms = async () => {
      setLoading(true);
      try {
        const queryParams = Object.fromEntries([...searchParams]);
        const res = await API.get("/rooms", { params: queryParams });
        setRooms(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch rooms:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = {};
    if (city) params.city = city;
    if (rent) params.rent = rent;
    if (gender) params.gender = gender;
    if (category) params.category = category;
    setSearchParams(params);
  };

  const clearFilters = () => {
    setCity("");
    setRent("");
    setGender("");
    setCategory("");
    setSearchParams({});
  };

  return (
    <div className="bg-[#f6f2ee] min-h-screen py-10 px-6 md:px-16">
      <div className="flex flex-col md:flex-row gap-8">

        {/* Filters Sidebar */}
        <div className="w-full md:w-1/4 bg-white p-6 rounded-2xl shadow-sm h-fit">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Filters</h2>
            <button onClick={clearFilters} className="text-sm text-orange-500 hover:underline">Clear All</button>
          </div>

          <form onSubmit={handleSearch} className="flex flex-col gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50"
              >
                <option value="">Any City</option>
                <option value="Delhi">Delhi</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Pune">Pune</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Chennai">Chennai</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Rent (₹)</label>
              <input
                type="number"
                value={rent}
                onChange={(e) => setRent(e.target.value)}
                placeholder="e.g. 15000"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50"
              >
                <option value="">All Types</option>
                <option value="PG">PG</option>
                <option value="Hostel">Hostel</option>
                <option value="Room">Room</option>
                <option value="Flat">Flat</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender Preference</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50"
              >
                <option value="">Any</option>
                <option value="Male">Male Only</option>
                <option value="Female">Female Only</option>
                <option value="Any">Co-ed (Any)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition-colors mt-2"
            >
              Apply Filters
            </button>
          </form>
        </div>

        {/* Results Area */}
        <div className="w-full md:w-3/4">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800">
              {city ? `Rooms in ${city}` : "Explore All Rooms"}
            </h1>
            <p className="text-gray-500 mt-1">Found {rooms.length} results matching your criteria</p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
            </div>
          ) : rooms.length === 0 ? (
            <div className="bg-white p-10 rounded-2xl shadow-sm text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No rooms found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your filters to see more results.</p>
              <button onClick={clearFilters} className="bg-orange-100 text-orange-600 px-6 py-2 rounded-full font-medium hover:bg-orange-200 transition-colors">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rooms.map((room) => (
                <Link to={`/rooms/${room._id}`} key={room._id} className="bg-white rounded-xl shadow-sm hover:shadow-lg overflow-hidden transition-all group flex flex-col h-full">
                  <div className="relative">
                    <img
                      src={room.image || "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"}
                      alt={room.title}
                      className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs px-3 py-1.5 rounded-full font-bold shadow-sm">
                      ₹{room.rent} <span className="font-normal text-gray-500">/ mo</span>
                    </div>
                  </div>
                  <div className="p-5 flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-gray-800 line-clamp-1 group-hover:text-orange-500 transition-colors">{room.title}</h3>
                    </div>
                    <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {room.city}
                    </p>

                    <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                      <span>{room.genderPreference === 'Any' ? 'Co-ed' : `${room.genderPreference} Only`}</span>
                      <span className="text-orange-500 font-medium group-hover:underline">View Details →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Search;
