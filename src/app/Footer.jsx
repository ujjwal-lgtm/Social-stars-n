import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="jo-footer bg-black text-white">
      <div className="jo-container">
        {/* Footer Top */}
        <div className="jo-footer-top bg-gradient-to-r from-red-500 to-orange-400 rounded-t-2xl p-6">
          <div className="row items-center">
            {/* Logo */}
            <div className="col-lg-3 col-6">
              <a href="/">
                <img
                  src="/assets/img/logo-white.svg"
                  alt="logo"
                  className="logo h-10"
                />
              </a>
            </div>

            {/* Newsletter */}
            <div className="col-lg-6 order-lg-1 order-2">
              <form className="jo-footer-top__nwsltr flex bg-white rounded-full overflow-hidden max-w-xl mx-auto">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="flex-1 px-4 py-2 text-black outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-pink-500 to-orange-500 text-white font-medium"
                >
                  Get Newsletter
                </button>
              </form>
            </div>

            {/* Socials */}
         


      <div className="col-lg-3 col-6 order-lg-2 order-1 flex justify-end space-x-3">
        {/* Facebook */}
        <a
          href="#"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-blue-600"
        >
          <FaFacebookF />
        </a>

        {/* Twitter */}
        <a
          href="#"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-sky-400"
        >
          <FaTwitter />
        </a>

        {/* Instagram */}
        <a
          href="#"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-pink-500"
        >
          <FaInstagram />
        </a>

        {/* YouTube */}
        <a
          href="#"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-red-600"
        >
          <FaYoutube />
        </a>
      </div>

          </div>
        </div>

        {/* Footer Middle */}
        <div className="jo-footer-middle py-10">
          <div className="row g-4">
            {/* Contact */}
            <div className="col-xl-4 col-md-6">
              <h5 className="font-bold mb-3">Get in Touch</h5>
              <a href="mailto:contact.me@gmail.com" className="hover:underline">
                contact.me@gmail.com
              </a>
            </div>

            {/* Categories */}
            <div className="col-xl-4 col-md-6">
  <h5 className="font-bold mb-3">Browse Categories</h5>
  <div className="grid grid-cols-2 gap-y-2 gap-x-6">
    <a href="#">Music</a>
    <a href="#">Sports</a>
    <a href="#">Gaming</a>
    <a href="#">Fashion</a>
    <a href="#">Art</a>
    <a href="#">Photography</a>
  </div>
</div>

            {/* Instagram Feed */}
            <div className="col-xl-4 col-md-6">
              <h5 className="font-bold mb-3">Instagram feed</h5>
              <div className="flex gap-3 flex-wrap">
                <img src="/assets/img/footer-img-1.jpg" alt="Footer" className="w-20 h-20 object-cover rounded-md" />
                <img src="/assets/img/footer-img-2.jpg" alt="Footer" className="w-20 h-20 object-cover rounded-md" />
                <img src="/assets/img/footer-img-3.jpg" alt="Footer" className="w-20 h-20 object-cover rounded-md" />
                <img src="/assets/img/footer-img-4.jpg" alt="Footer" className="w-20 h-20 object-cover rounded-md" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="text-center py-4 border-t border-gray-700">
          <p className="mb-0 text-gray-400">
            Copyright ©2024 Developed by <span className="text-white">Influtics</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
