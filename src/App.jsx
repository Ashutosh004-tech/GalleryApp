import axios from "axios";
import { use, useState } from "react";
import Navbar from "./components/Navbar";

export default function App() {
  const [items, setItems] = useState([]);

  const getRespones = async () => {
    const respones = await axios.get(
      "https://picsum.photos/v2/list?page=2&limit=30",
    );
    setItems(respones.data);
  };

  let userData = "Click on the button to get images";

  if (items.length > 0) {
    userData = items.map((el, idx) => {
      return (
        <div
          key={idx}
          className=" transition ease-in  duration-150 hover:bg-gray-200 hover:text-pink-400 rounded-xl"
        >
          <div className="h-100 w-100 p-2 m-2">
            <img src={el.download_url} alt="" className="h-[400px] w-[400px]" />
          </div>
          <h1 className="p-2 m-2 text-3xl">
            <span className="text-blue-400">Author : </span>
            {el.author}
          </h1>
        </div>
      );
    });
  }

  return (
    <>
      <div className="w-full h-screen">
        <Navbar />

        {!items.length ? (
          <div className="flex flex-wrap h-[89vh] relative top-20 w-full p-4 gap-8">
            <div className=" h-full p-6 w-[30%] flex flex-col items-center">
              <div>
                <h3 className="text-6xl font-bold font-mono p-2 mt-5">
                  Welcome to the <span className="text-gray-600">Image</span>{" "}
                  world,
                </h3>
                <p className="text-3xl p-2">
                  <span className="text-2xl font-bold font-mono text-blue-400">
                    Gallery App{" "}
                  </span>{" "}
                  - Explore and discover beautiful images in one place.
                </p>
              </div>
              <button
                onClick={getRespones}
                className=" mt-15 w-[90%] px-8 py-4 rounded-full bg-black text-white font-semibold text-lg shadow-lg transition-all duration-300 hover:bg-zinc-800 hover:scale-105 hover:shadow-2xl active:scale-95"
              >
                Explore Now
              </button>
            </div>
            <div className="bg-blue-300 w-[65%] h-full p-3">
              <h4>Hii right</h4>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap p-2 items-center justify-center">
            {userData}
          </div>
        )}
      </div>
    </>
  );
}
