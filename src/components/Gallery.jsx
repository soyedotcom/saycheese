import { useRef, useState, useEffect, useCallback } from "react";

const Gallery = () => {
  const photoRef = useRef(null);
  const [photos, setPhotos] = useState([]);

  const addPhoto = useCallback((photoData) => {
    try {
      if (!photoData) return;
      setPhotos((prev) => [...prev, photoData]);

      console.log("photo has been added");
    } catch (error) {
      console.error(`Unable to add photo: ${error}`);
    }
  }, []);

  const clearPhoto = () => {
    try {
      if (photoRef.current) {
        const photo = photoRef.current;
        const context = photo.getContext("2d");

        context.clearRect(0, 0, photo.width, photo.height);
      }

      console.log("photo cleared");
    } catch (error) {
      console.error(`Unable to clear photo: ${error}`);
    }
  };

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
