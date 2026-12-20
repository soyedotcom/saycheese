import { useEffect } from "react";

const Gallery = ({ photos }) => {
  useEffect(() => {
    console.log(photos);
  }, [photos]);

  return (
    <>
      <section className="flex flex-col items-center gap-5 h-full ">
        <div className="flex flex-col gap-5 p-5 overflow-y-auto scrollbar-thin shadow-md rounded-md w-full items-center">
          {photos.map((photo, index) => (
            <div key={index} className="bg-white p-3 pb-[5vh]">
              <img
                className="object-cover w-[15vw] max-w-45 aspect-square"
                src={photo}
                alt={`photo ${index + 1}`}
              />
            </div>
          ))}
        </div>

        <button className="h-20% w-full text-center bg-violet-400 rounded-md p-2 hover:cursor-pointer">
          Save All
        </button>
      </section>
    </>
  );
};

export default Gallery;
