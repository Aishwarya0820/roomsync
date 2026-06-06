function About() {
  return (
    <div className="bg-[#f6f2ee] min-h-screen py-20 px-6 md:px-20">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm p-10 md:p-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">About UrbanStay</h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-8">
          UrbanStay is your trusted partner for finding the perfect room or PG in your city. We believe that finding a place to live should be simple, transparent, and hassle-free. Our platform connects property owners with individuals looking for quality living spaces.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
          <div className="p-6 bg-orange-50 rounded-2xl">
            <h3 className="text-xl font-bold text-orange-600 mb-3">Our Mission</h3>
            <p className="text-gray-600 text-sm">To simplify urban living by providing a reliable and intuitive platform for renting spaces.</p>
          </div>
          <div className="p-6 bg-blue-50 rounded-2xl">
            <h3 className="text-xl font-bold text-blue-600 mb-3">Verified Listings</h3>
            <p className="text-gray-600 text-sm">Every property on our platform goes through a verification process to ensure quality and safety.</p>
          </div>
          <div className="p-6 bg-green-50 rounded-2xl">
            <h3 className="text-xl font-bold text-green-600 mb-3">Community First</h3>
            <p className="text-gray-600 text-sm">We are building a community where both owners and tenants can thrive with mutual trust.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
