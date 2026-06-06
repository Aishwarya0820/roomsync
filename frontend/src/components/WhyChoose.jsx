function WhyChoose() {
  return (
    <div className="bg-[#f6f2ee]">

      {/* ================= OUR PROMISE ================= */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-20 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT CONTENT */}
        <div className="flex-1">
          <p className="text-orange-500 text-sm font-semibold tracking-wide uppercase">
            OUR PROMISE
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3 leading-tight max-w-md">
            We redefine the way you stay in the city.
          </h2>

          {/* FEATURES */}
          <div className="mt-10 space-y-8">

            {/* ITEM */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-100 text-orange-500 font-bold">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-base">Verified Listings</h4>
                <p className="text-gray-500 text-sm mt-1 leading-relaxed max-w-sm">
                  Every property undergoes a rigorous 40-point verification before listing.
                </p>
              </div>
            </div>

            {/* ITEM */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-yellow-100 text-yellow-600 font-bold">
                ✕
              </div>
              <div>
                <h4 className="font-semibold text-base">No Brokerage</h4>
                <p className="text-gray-500 text-sm mt-1 leading-relaxed max-w-sm">
                  Rent directly without paying extra middleman fees.
                </p>
              </div>
            </div>

            {/* ITEM */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 font-bold">
                ☎
              </div>
              <div>
                <h4 className="font-semibold text-base">24/7 Support</h4>
                <p className="text-gray-500 text-sm mt-1 leading-relaxed max-w-sm">
                  We are always available to help you anytime.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 flex justify-center">
          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
              alt="home"
              className="w-[380px] md:w-[420px] rounded-2xl object-cover shadow-lg"
            />

            {/* FLOATING CARD */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white shadow-xl rounded-xl px-6 py-3 w-[260px] text-center">
              <p className="text-orange-500 font-bold text-lg">10k+</p>
              <p className="text-xs text-gray-500 mt-1">
                Happy residents found their perfect home
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* ================= JOURNEY ================= */}
      <div className="bg-[#e9dfd4] py-20 px-6">

        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold">
            Your Journey Home
          </h2>

          <p className="text-gray-500 mt-3">
            Find your spot in just three simple steps
          </p>

          <div className="grid md:grid-cols-3 gap-12 mt-16">

            {/* STEP */}
            {[1, 2, 3].map((step, i) => (
              <div key={i}>
                <div className="w-14 h-14 mx-auto bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-orange-500 font-bold">{step}</span>
                </div>

                <h4 className="mt-5 font-semibold text-base">
                  {step === 1 && "Browse & Filter"}
                  {step === 2 && "Book a Visit"}
                  {step === 3 && "Move In"}
                </h4>

                <p className="text-gray-500 text-sm mt-2 leading-relaxed max-w-xs mx-auto">
                  {step === 1 && "Use filters to find the perfect match."}
                  {step === 2 && "Schedule a visit easily."}
                  {step === 3 && "Complete paperwork and move in hassle-free."}
                </p>
              </div>
            ))}

          </div>
        </div>

      </div>

    </div>
  );
}

export default WhyChoose;