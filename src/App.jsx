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
      <div className="w-full h-full absolute top-20">
        <Navbar />

        {!items.length ? (
          <div className="">
            <div className="left">
              <button
                onClick={getRespones}
                className="bg-green-600 p-4 rounded-3xl m-3 text-white transition duration-150 ease-in hover:bg-blue-800"
              >
                Explore
              </button>
            </div>
            <div className="right">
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
