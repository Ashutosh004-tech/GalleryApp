import { useState } from "react";

export default function ImageCard(props) {
  const [crnPage, setCrnPage] = useState(1);

  const prevPage = () => {
    setCrnPage(crnPage - 1);
  };
  const nextPage = () => {
    setCrnPage(crnPage + 1);
  };
  const end = crnPage * 10;
  const start = end - 10;
  
  const datalen = props.userData.length.toFixed(1);


  return (
    <>
      <div className="flex flex-wrap p-2 items-center justify-center mt-20">
        {props.userData.slice(start, end)}
      </div>
      <div className="flex w-full bg-red-200 justify-center">
        
        <button className="bg-blue-300 p-4 rounded" onClick={prevPage}>
          Previous
        </button>
        <h2 className="text-3xl p-2 bg-gray">{crnPage}</h2>
        <button className="bg-red-300 p-4 rounded" onClick={nextPage}>
          Next
        </button>
      </div>
    </>
  );
}
