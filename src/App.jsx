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

  let userData = "No user Data";

  if (items.length > 0) {
    userData = items.map((el, idx) => {
      return (
        <div key={idx}>
          <div>
            <img src={el.download_url} alt="" className="h-[400px] w-[400px]" />
          </div>
          <h1>{el.author}</h1>
        </div>
      );
    });
  }

  return (
    <>
      <Navbar />
      <div className="w-full h-screen bg-gray-200 ">
        {!items.length ? (
          <button
            onClick={getRespones}
            className="bg-green-300 p-4 rounded-3xl m-3"
          >
            GET Data
          </button>
        ) : (
          ""
        )}

        <div>{userData}</div>
      </div>
    </>
  );
}
