import { useEffect } from "react";

const Gallery = ({ photos }) => {
  useEffect(() => {
    console.log(photos);
  }, [photos]);

  return (
    <section className="bg-green-300 w-150 flex items-center p-5">
      <div className="grid grid-cols-3 gap-5">
        {photos.map((photo, index) => (
          <div key={index}>
            <img
              className="object-cover aspect-square"
              src={photo}
              alt={`photo ${index + 1}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
