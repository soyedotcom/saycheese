import { useState, useCallback } from "react";
import Camera from "../components/Camera";
import Gallery from "../components/Gallery";
import Settings from "../components/Settings";

const Photobooth = () => {
  const [photos, setPhotos] = useState([]);
  const [filter, setFilter] = useState("none");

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
      <main className="flex items-center justify-around w-screen h-screen p-10">
        <aside className="h-full w-full max-w-[20vw]">
          <Settings selected={filter} onSelect={setFilter} />
        </aside>

        <section className="flex-1 flex items-center justify-center">
          <Camera addPhoto={addPhoto} filter={filter} />
        </section>

        <aside className="h-full w-full max-w-[20vw]">
          <Gallery photos={photos} />
        </aside>
      </main>
    </>
  );
};

export default Photobooth;
