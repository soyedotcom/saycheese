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
      <main className="relative flex flex-row items-center justify-center align-middle m-10">
        <aside className="absolute left-0">Filters</aside>

        <section>
          <Camera addPhoto={addPhoto} />
        </section>

        <aside className="absolute right-0">
          <Gallery photos={photos} />
        </aside>
      </main>
    </>
  );
};

export default Photobooth;
