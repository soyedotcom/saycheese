import { useState } from "react";
import NavBar from "../components/NavBar";
import Camera from "../components/Camera";
import Gallery from "../components/PhotoStack";
import Settings from "../components/Settings";

const Photobooth = () => {
  const [filter, setFilter] = useState("none");

  return (
    <>
      <main className="flex flex-col w-dvw h-dvh overflow-hidden">
        <NavBar />

        <section className="relative lg:flex lg:flex-row flex-1 lg:justify-evenly min-h-0 lg:px-15">
          <aside className="lg:static lg:shrink-0 absolute inset-x-0 top-3 z-20">
            <Settings selected={filter} onSelect={setFilter} />
          </aside>

          <section className="lg:static lg:flex-1 lg:min-w-0 absolute inset-0">
            <Camera filter={filter} />
          </section>

          <aside className="lg:static lg:shrink-0 absolute bottom-3 left-3 z-20">
            <Gallery />
          </aside>
        </section>
      </main>
    </>
  );
};

export default Photobooth;
