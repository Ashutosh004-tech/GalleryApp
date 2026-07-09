export default function Home(props) {
  return (
    <>
      <div className="flex flex-wrap h-[89vh] mt-20 w-full p-4 gap-8">
        <div className=" h-full p-6 w-[30%] flex flex-col items-center">
          <div>
            <h3 className="text-6xl font-bold font-mono p-2 mt-5 ">
              Welcome to the <span className="text-gray-600">Image</span> world,
            </h3>
            <p className="text-3xl p-2">
              <span className="text-2xl font-bold font-mono text-blue-400">
                Gallery App{" "}
              </span>{" "}
              - Explore and discover beautiful images in one place.
            </p>
          </div>
          <button
            onClick={props.getRespones}
            className=" mt-15 w-[90%] px-8 py-4 rounded-full bg-black text-white font-semibold text-lg shadow-lg transition-all duration-300 hover:bg-zinc-800 hover:scale-105 hover:shadow-2xl active:scale-95"
          >
            Explore Now
          </button>
        </div>
        <div className="bg-blue-300 w-[65%] h-full p-3">
          <h4>Hii right</h4>
        </div>
      </div>
    </>
  );
}
