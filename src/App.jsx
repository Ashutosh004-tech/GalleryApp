import axios from "axios";
import { use, useState } from "react";

export default function App() {
  const [items, setItems] = useState([]);

  const getRespones = async () => {
    const respones = await axios.get(
      "https://picsum.photos/v2/list?page=2&limit=30",
    );
    setItems(respones.data);
  };

  let userData = "No user Data"

  if(items.length>0){
    userData = items.map((el,idx)=>{
      return <div key={idx}>
        <h1>{}</h1>
      </div>
    })
  }

  return (
    <>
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
      {console.log(items)}
    </>
  );
}
