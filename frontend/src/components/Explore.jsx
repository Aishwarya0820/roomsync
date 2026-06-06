import { Link } from "react-router-dom";

const cities = [
  {
    name: "Delhi",
    listings: "450+ Listings",
    img: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
  },
  {
    name: "Bangalore",
    listings: "820+ Listings",
    img: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2",
  },
  {
    name: "Mumbai",
    listings: "310+ Listings",
    img: "https://images.unsplash.com/photo-1562979314-bee7453e911c",
  },
  {
    name: "Pune",
    listings: "290+ Listings",
    img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f",
  },
  {
    name: "Hyderabad",
    listings: "540+ Listings",
    img: "https://images.unsplash.com/photo-1589308078055-eb6c4c1f4c7d",
  },
  {
    name: "Chennai",
    listings: "210+ Listings",
    img: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a",
  },
];

function Explore() {
  return (
    <div className="bg-[#f6f2ee] py-16 px-6 md:px-20">

      {/* Top Section */}
      <p className="text-orange-500 text-sm font-semibold tracking-wide">
        DESTINATIONS
      </p>

      <div className="flex justify-between items-center mt-2">
        <h2 className="text-3xl md:text-4xl font-bold">
          Explore Areas
        </h2>

        <span className="text-orange-500 text-sm cursor-pointer hover:underline">
          View all locations →
        </span>
      </div>

      {/* Cities Section */}
      <div className="flex justify-between items-center mt-10 flex-wrap gap-8">
        {cities.map((city, index) => (
          <Link
            to={`/search?city=${city.name}`}
            key={index}
            className="flex flex-col items-center text-center w-[120px] group cursor-pointer"
          >
            {/* Image */}
            <img
              src={city.img}
              alt={city.name}
              className="w-24 h-24 rounded-full object-cover group-hover:scale-105 transition-transform shadow-md"
            />

            {/* Text */}
            <h3 className="mt-4 font-semibold text-base group-hover:text-orange-500 transition-colors">
              {city.name}
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              {city.listings}
            </p>
          </Link>
        ))}
      </div>

    </div>
  );
}

export default Explore;