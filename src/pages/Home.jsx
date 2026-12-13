import { Link } from "react-router";

const Home = () => {
  return (
    <>
      <main>
        <div className="relative">
          <div className="absolute flex flex-col  justify-center w-screen h-screen">
            <div className="bg-red-500 w-full h-[5vh]"></div>
            <div className="bg-orange-500 w-full h-[5vh]"></div>
            <div className="bg-yellow-500 w-full h-[5vh]"></div>
            <div className="bg-green-500 w-full h-[5vh]"></div>
            <div className="bg-blue-500 w-full h-[5vh]"></div>
          </div>

          <div className="absolute z-10 flex w-screen h-screen justify-center items-center">
            <Link to="/photobooth">
              <img
                src="camera.png"
                alt="hero_camera_image"
                className="w-[20vw] object-contain hover:rotate-5 hover:cursor-pointer transition duration-200"
              />
            </Link>
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;
