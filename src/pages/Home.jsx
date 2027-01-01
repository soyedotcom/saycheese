import ColourStrip from "../components/ColourStrip";
import PolaroidCam from "../components/PolaroidCam";
import NavBar from "../components/NavBar";

const Home = () => {
  return (
    <>
      <main className="flex flex-col w-dwh h-dvh overflow-hidden">
        <NavBar />

        <div className="flex flex-col gap-20 py-10">
          <section>
            <h1 className="text-center text-3xl font-bold pt-10 md:text-5xl lg:text-6xl">
              Click the camera to start
            </h1>
          </section>

          <div className="flex flex-col justify-center align-middle items-center h-full">
            <ColourStrip />
            <PolaroidCam />
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;
