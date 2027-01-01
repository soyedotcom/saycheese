import { useState } from "react";
import NavBar from "../components/NavBar";
import Camera from "../components/Camera";
import Gallery from "../components/PhotoStack";
import Settings from "../components/Settings";

const Photobooth = () => {
  const [filter, setFilter] = useState("none");

  return (
    <>
      <main className="flex flex-col w-dwh h-dvh overflow-hidden">
        <NavBar />

        <section className="flex flex-1 justify-evenly min-h-0 px-15">
          <aside className="shrink-0">
            <Settings selected={filter} onSelect={setFilter} />
          </aside>

          <section className="flex-1">
            <Camera filter={filter} />
          </section>

          <aside className="shrink-0">
            <Gallery />
          </aside>
        </section>
      </main>
    </>
  );
};

export default Photobooth;
