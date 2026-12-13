import { useState, useCallback } from "react";
import Camera from "../components/Camera";
import Gallery from "../components/Gallery";

const Photobooth = () => {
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

  return (
    <>
      <main className="flex flex-col items-center gap-10 m-5">
        <Camera addPhoto={addPhoto} />

        <Gallery photos={photos} />
      </main>
    </>
  );
};

export default Photobooth;
