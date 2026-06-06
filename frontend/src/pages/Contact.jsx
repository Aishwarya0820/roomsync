function Contact() {
  return (
    <div className="bg-[#f6f2ee] min-h-screen py-20 px-6 md:px-20">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-sm p-10 md:p-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-gray-600">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
        
        <form className="flex flex-col gap-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
              <input type="text" className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-orange-500 bg-gray-50 outline-none" placeholder="John" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
              <input type="text" className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-orange-500 bg-gray-50 outline-none" placeholder="Doe" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input type="email" className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-orange-500 bg-gray-50 outline-none" placeholder="john@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
            <textarea rows="5" className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-orange-500 bg-gray-50 outline-none" placeholder="How can we help you?"></textarea>
          </div>
          <button type="button" onClick={() => alert("Message sent successfully!")} className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-transform hover:-translate-y-1 shadow-lg mt-4">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
