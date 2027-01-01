import ColourStrip from "../components/ColourStrip";
import PolaroidCam from "../components/PolaroidCam";
import NavBar from "../components/NavBar";

const Home = () => {
  return (
    <>
      <main className="flex flex-col w-dvw h-dvh overflow-hidden">
        <NavBar />

        <div className="flex flex-1 min-h-0 flex-col items-center justify-center gap-10">
          <section>
            <h1 className="text-center text-3xl font-bold md:text-5xl lg:text-6xl">
              Click the camera to start
            </h1>
          </section>

          <div className="flex flex-col justify-center items-center gap-5">
            <ColourStrip />
            <PolaroidCam />
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;
