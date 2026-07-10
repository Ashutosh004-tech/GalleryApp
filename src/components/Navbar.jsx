export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/20 border-b border-white/30 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-pink-600 cursor-pointer">
          GalleryApp
        </h1>
        <div>
          <input
            type="text"
            placeholder="Search notes..."
            className="flex-1 px-5 py-3 bg-transparent outline-none text-gray-800 placeholder-gray-600 transition-all duration-300 hover:bg-gray-300"
          />

          <button className="px-6 py-3 bg-pink-600 text-white font-medium hover:bg-pink-300 cursor-pointer transition duration-300">
            Search
          </button>
        </div>
      </div>
    </nav>
  );
}
