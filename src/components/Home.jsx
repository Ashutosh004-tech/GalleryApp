export default function Home(props) {
  const items = [
    {
      img: "https://images.unsplash.com/photo-1782064230154-ba47c8714d9e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8",
      heading: "Moonlit Serenity",
      about:
        "A peaceful view of the glowing moon illuminating the night sky, capturing the beauty, silence, and mystery of nature after sunset.",
    },
    {
      img: "https://images.unsplash.com/photo-1783270167013-cb447021d518?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      heading: "Bridge to Tranquility",
      about:
        "A charming wooden bridge stretching over a calm river, surrounded by lush scenery that invites you to pause, breathe, and enjoy the quiet moments.",
    },
    {
      img: "https://images.unsplash.com/photo-1772232818798-a4b5ff9c13ff?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      heading: "Urban Glow",
      about:
        "A picturesque cityscape where modern architecture meets everyday life, showcasing the warmth, lights, and timeless charm of a beautiful town.",
    },
  ];
  return (
    <>
      <div className="flex flex-col lg:flex-row min-h-screen mt-20 w-full p-6 gap-8">
        {/* Left Section */}
        <div className="w-full lg:w-[35%] flex flex-col justify-center">
          <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-mono leading-tight">
            Welcome to the <span className="text-gray-600">Image</span> world,
          </h3>

          <p className="mt-4 text-lg sm:text-2xl lg:text-3xl">
            <span className="font-bold font-mono text-blue-400">
              Gallery App
            </span>{" "}
            - Explore and discover beautiful images in one place.
          </p>

          <button
            onClick={props.getRespones}
            className="mt-10 w-full cursor-pointer lg:w-[90%] px-8 py-4 rounded-full bg-black text-white font-semibold text-lg shadow-lg transition-all duration-300 hover:bg-zinc-800"
          >
            Explore Now
          </button>
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-[65%] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((el, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-2xl h-[600px] hover:opacity-90"
            >
              <img src={el.img} alt="" className="w-full h-full object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-0 p-5 text-white">
                <h2 className="text-xl font-bold mb-2">{el.heading}</h2>

                <p className="text-sm opacity-90">{el.about}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
