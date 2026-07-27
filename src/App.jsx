import axios from "axios";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import ImageCard from "./components/ImageCard";

export default function App() {
  const [items, setItems] = useState([]);

  const getRespones = async () => {
    const respones = await axios.get(
      "https://picsum.photos/v2/list?page=2&limit=120",
    );
    setItems(respones.data);
  };

  let userData = "Click on the button to get images";

  if (items.length > 0) {
    userData = items.map((el, idx) => {
      return (
        <div
          key={idx}
          className=" transition ease-in duration-150 hover:bg-gray-200 hover:text-pink-400 rounded-xl m-2"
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
          <Home getRespones={getRespones}/>
        ) : (
          <ImageCard userData={userData}/>
        )}
        <Footer />
      </div>
    </>
  );
}
