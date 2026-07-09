export default function Footer() {
  return (
    <footer className="bg-gray-300 text-white py-12 mt-4">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* Logo */}
        <div>
          <h2 className="text-3xl font-bold text-pink-500">
            Gallery App
          </h2>
          <p className="text-gray-900 mt-4 leading-7">
            Discover beautiful photos from around the world. Search,
            explore, and download stunning images effortlessly.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-5">Contact</h3>

          <div className="space-y-3 text-gray-400">
            <p className="flex items-center gap-3 text-black">
              <i className="fa-solid fa-phone text-pink-500"></i>
              +91 73728 99999
            </p>

            <p className="flex items-center gap-3 text-black">
              <i className="fa-solid fa-envelope text-pink-500"></i>
              gallery12@gmail.com
            </p>

            <p className="flex items-center gap-3 text-black">
              <i className="fa-solid fa-location-dot text-pink-500"></i>
              Odisha, India
            </p>
          </div>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Follow Us
          </h3>

          <div className="flex gap-4">

            <a
              href="#"
              className="w-12 h-12 rounded-full  border border-gray-600 flex items-center justify-center hover:bg-pink-500 hover:border-pink-500 transition duration-300"
            >
              <i className="fa-brands fa-instagram text-xl"></i>
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition duration-300"
            >
              <i className="fa-brands fa-facebook-f text-xl"></i>
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition duration-300"
            >
              <i className="fa-brands fa-twitter text-xl"></i>
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition duration-300"
            >
              <i className="fa-brands fa-youtube text-xl"></i>
            </a>

          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="mt-10 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Gallery App. All Rights Reserved.
      </div>
    </footer>
  );
}
