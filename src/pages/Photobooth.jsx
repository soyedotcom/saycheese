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
      <main className="flex items-center justify-around w-screen h-screen px-10">
        <aside className="bg-blue-300 h-full w-full max-w-[20vw]">
          Filters
        </aside>

        <section className="flex-1 flex items-center justify-center">
          <Camera addPhoto={addPhoto} />
        </section>

        <aside className="bg-blue-300 h-full w-full max-w-[20vw]">
          <Gallery photos={photos} />
        </aside>
      </main>
    </>
  );
};

export default Photobooth;
