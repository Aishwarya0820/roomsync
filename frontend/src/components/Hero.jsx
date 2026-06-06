//import heroImg from "../assets/room.jpg";

function Hero() {
  return (
    <div className="bg-[#f6f2ee] px-6 md:px-16 pt-10 pb-16">

      {/* HERO SECTION */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10">

        {/* LEFT TEXT */}
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Find Your Perfect{" "}
            <span className="text-orange-500 italic">Sanctuary</span> in the City.
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Discover verified PGs that feel like home. Simple, fast, and curated for your lifestyle.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full md:w-[500px]">
          <img
            src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
            alt="room"
            className="w-full h-[350px] object-cover rounded-xl shadow-md"
          />
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="bg-white shadow-xl rounded-2xl mt-12 px-4 py-4 flex flex-col md:flex-row items-center gap-3 md:gap-4 max-w-4xl">

        {/* INPUT */}
        <input
          type="text"
          placeholder="Enter City / Area"
          className="w-full md:w-[30%] px-4 py-3 border border-gray-200 rounded-lg focus:outline-none"
        />

        {/* GENDER */}
        <select className="w-full md:w-[20%] px-4 py-3 border border-gray-200 rounded-lg focus:outline-none">
          <option>Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        {/* BUDGET */}
        <select className="w-full md:w-[20%] px-4 py-3 border border-gray-200 rounded-lg focus:outline-none">
          <option>Budget</option>
          <option>₹5,000</option>
          <option>₹10,000</option>
        </select>

        {/* BUTTON */}
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg w-full md:w-auto">
          🔍 Search
        </button>
      </div>

    </div>
  );
}

export default Hero;