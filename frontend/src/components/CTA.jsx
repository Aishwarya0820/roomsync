function CTA() {
  return (
    <section className="w-full bg-[#f5f2ed] py-16 px-4">
      
      <div className="max-w-6xl mx-auto">
        <div
          className="w-full min-h-[360px] rounded-[32px] overflow-hidden relative bg-cover bg-center flex items-center justify-center text-center px-6 md:px-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80')",
          }}
        >
          <div className="max-w-2xl">
            
            {/* Heading */}
            <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight">
              Ready to list your <br className="hidden md:block" />
              space?
            </h1>

            {/* Subtext */}
            <p className="text-gray-300 text-sm md:text-base mt-5 leading-relaxed">
              Join thousands of property owners earning more through the curated
              ecosystem.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              
              <button className="bg-[#b72f01] text-white px-8 h-[52px] rounded-full font-semibold hover:bg-[#982700] transition">
                List Your Property
              </button>

              <button className="border border-white text-white px-8 h-[52px] rounded-full font-semibold hover:bg-white hover:text-black transition">
                Talk to an Expert
              </button>

            </div>

          </div>
        </div>
      </div>

    </section>
  );
}

export default CTA;