import { useRef, useEffect, useState } from "react";
import "./App.css";

function App() {
  const camera = useRef(null);
  const photo = useRef(null);

  const [cameraActive, setCameraActive] = useState(false);

  const getCameraFeed = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: false })
      .then((stream) => {
        let cameraFeed = camera.current;
        cameraFeed.srcObject = stream;
        cameraFeed.play();

        console.log("camera initialized");
        setCameraActive(true);
      })
      .catch((error) => {
        setCameraActive(false);
        console.error(`Unable to access camera: ${error}`);
      });
  };

  const takePhoto = () => {
    console.log("photo captured");
  };

  const clearPhoto = () => {
    console.log("photo cleared");
  };

  return (
    <>
      <main className="flex flex-col items-center gap-10 m-5">
        <button
          onClick={getCameraFeed}
          className="hover:cursor-pointer bg-violet-400 p-2"
        >
          Start taking photos!
        </button>

        <section className="flex gap-10 items-center">
          <div className="bg-pink-300 w-70 h-70 flex flex-col">
            <div className="h-full">
              <video ref={camera} className="object-cover h-full scale-x-[-1]">
                Allow camera access to take photos
              </video>
            </div>

            <div>
              <button
                onClick={takePhoto}
                className="w-full bg-red-500 hover:cursor-pointer"
              >
                Take Photo
              </button>
            </div>
          </div>

          <div className="bg-blue-300 w-70 h-70 flex flex-col">
            <canvas ref={photo} className="object-cover h-full">
              Photos will appear here
            </canvas>

            <div>
              <button
                onClick={clearPhoto}
                className="w-full bg-red-500 hover:cursor-pointer"
              >
                Clear Photo
              </button>
            </div>
          </div>
        </section>

        <section className="bg-green-300 w-150 h-40"></section>
      </main>
    </>
  );
}

export default App;
