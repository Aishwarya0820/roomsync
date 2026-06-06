import { Link } from "react-router-dom";

const categories = [
  { name: "Hostel", icon: "🏢", query: "Hostel" },
  { name: "PG", icon: "🏠", query: "PG" },
  { name: "Rooms", icon: "🚪", query: "Room" },
  { name: "Flats", icon: "🔑", query: "Flat" },
];

function Categories() {
  return (
    <div className="bg-white py-16 px-6 md:px-20">
      <div className="flex justify-between items-end mb-10">
        <div>
          <p className="text-orange-500 text-sm font-semibold tracking-wide uppercase">Property Types</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Explore Categories</h2>
        </div>
        <Link to="/search" className="hidden md:block text-orange-500 font-medium hover:underline">
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat, index) => (
          <Link 
            key={index} 
            to={`/search?category=${cat.query}`}
            className="group flex flex-col items-center justify-center bg-gray-50 border border-gray-100 p-8 rounded-3xl hover:bg-orange-500 hover:shadow-xl transition-all duration-300"
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
              {cat.icon}
            </div>
            <h3 className="font-bold text-gray-800 text-lg group-hover:text-white transition-colors">
              {cat.name}
            </h3>
          </Link>
        ))}
      </div>
      
      <div className="mt-8 text-center md:hidden">
        <Link to="/search" className="text-orange-500 font-medium hover:underline">
          View All Categories →
        </Link>
      </div>
    </div>
  );
}

export default Categories;
