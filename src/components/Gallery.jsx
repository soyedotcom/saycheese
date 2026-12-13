import { useEffect } from "react";

const Gallery = ({ photos }) => {
  useEffect(() => {
    console.log(photos);
  }, [photos]);

  return (
    <section className="flex flex-col items-center p-5 gap-5 h-full overflow-y-auto scrollbar-thin shadow-md rounded-md">
      {photos.map((photo, index) => (
        <div key={index} className="bg-white p-3 pb-15">
          <img
            className="object-cover w-[15vw] max-w-45 aspect-square"
            src={photo}
            alt={`photo ${index + 1}`}
          />
        </div>
      ))}
    </section>
  );
};

export default Gallery;
