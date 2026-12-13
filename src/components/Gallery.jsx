import { useEffect } from "react";

const Gallery = ({ photos }) => {
  useEffect(() => {
    console.log(photos);
  }, [photos]);

  return (
    <section className="bg-green-300 flex flex-col items-center gap-5">
      {photos.map((photo, index) => (
        <div key={index}>
          <img
            className="object-cover w-35 aspect-square"
            src={photo}
            alt={`photo ${index + 1}`}
          />
        </div>
      ))}
    </section>
  );
};

export default Gallery;
