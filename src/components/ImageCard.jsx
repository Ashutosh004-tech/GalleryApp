import { useState } from "react";

export default function ImageCard(props) {
  const [crnPage, setCrnPage] = useState(1);

  const prevPage = () => {
    setCrnPage(crnPage - 1);
  };
  const nextPage = () => {
    setCrnPage(crnPage + 1);
  };

  const lastPage = props.userData.length.toFixed();
  const end = crnPage * 9;
  const start = end - 9;

  return (
    <>
      <div className="flex flex-wrap p-2 items-center justify-center mt-20">
        {props.userData.slice(start, end)}
      </div>
      <div className="flex w-full justify-center gap-3 ">
        {crnPage == 1 ? (
          ""
        ) : (
          <button className="bg-blue-500 p-4 cursor-pointer rounded text-white transition-all duration-300 hover:bg-gray-400 hover:shadow-2xl" onClick={prevPage}>
            Previous
          </button>
        )}

        <h2 className="text-3xl p-2 bg-gray border rounded bg-pink-200 text-white px-4">{crnPage}</h2>
        {end < lastPage ? (
          <button className="bg-green-300 p-4 cursor-pointer rounded text-white transition-all duration-300 hover:bg-gray-400 hover:shadow-2xl" onClick={nextPage}>
            Next
          </button>
        ) : (
          ""
        )}
      </div>
    </>
  );
}
