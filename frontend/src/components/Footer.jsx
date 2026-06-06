function Footer() {
  return (
    <footer className="w-full bg-[#2d2922] py-16 px-6 md:px-0">
      <div className="max-w-[1100px] mx-auto">

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* LOGO */}
          <div>
            <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">
              <span className="text-[#c53a05]">▲</span> UrbanStay
            </h2>

            <p className="text-[#9e9e9e] leading-7 text-sm">
              Making quality living affordable and <br />
              accessible for everyone in every <br />
              city.
            </p>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">Company</h3>
            <ul className="space-y-3 text-[#9e9e9e] text-sm">
              <li>About Us</li>
              <li>Careers</li>
              <li>Press</li>
              <li>Blog</li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">Support</h3>
            <ul className="space-y-3 text-[#9e9e9e] text-sm">
              <li>Help Center</li>
              <li>Safety Center</li>
              <li>Community Guidelines</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* LEGAL */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">Legal</h3>
            <ul className="space-y-3 text-[#9e9e9e] text-sm">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Cookie Policy</li>
              <li>Law Enforcement</li>
            </ul>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-[#3b372f] mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-[#7c7c7c] text-sm text-center md:text-left">
            © 2024 UrbanStay Technologies. All rights reserved.
          </p>

          <div className="flex gap-5 text-[#cfcfcf] text-lg">
            <span>🌐</span>
            <span>🔗</span>
            <span>💬</span>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;