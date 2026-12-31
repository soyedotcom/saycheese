import { useState } from "react";
import Camera from "../components/Camera";
import Gallery from "../components/PhotoStack";
import Settings from "../components/Settings";

const Photobooth = () => {
  const [filter, setFilter] = useState("none");

  return (
    <>
      <main className="flex items-center justify-around w-screen h-screen p-10">
        <aside className="h-full w-full max-w-[20vw]">
          <Settings selected={filter} onSelect={setFilter} />
        </aside>

        <section className="flex-1 flex items-center justify-center">
          <Camera filter={filter} />
        </section>

        <aside className="h-full w-full max-w-[20vw]">
          <Gallery />
        </aside>
      </main>
    </>
  );
};

export default Photobooth;
