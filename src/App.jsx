import React, {
  useRef,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import "./App.css";

function App() {
  const videoRef = useRef(null);
  const photoRef = useRef(null);

  const [hasPhoto, setHasPhoto] = useState(false);

  const getVideo = () => {
    navigator.mediaDevices
      .getUserMedia({
        video: { width: 648, height: 864 },
      })
      .then((stream) => {
        let video = videoRef.current;
        video.srcObject = stream;
        video.play();
      })
      .catch((error) => {
        console.error(error);
      });
  };

  useEffect(() => {
    getVideo();
  }, [videoRef]);

  return (
    <>
      <h1 className="text-center text-2xl my-10 font-bold">
        Come take a photo!
      </h1>

      <div className="flex flex-col justify-center items-center gap-5 relative">
        <video
          id="camera"
          ref={videoRef}
          //className="border-2 rounded-lg w-[45vw] h-[60vh]"
          className={"result" + (hasPhoto ? "hasPhoto" : "")}
        ></video>

        <div
          id="photo"
          className="bg-red-500 rounded-full outline-2 outline-offset-2 w-14 h-14 hover:cursor-pointer"
        >
          <button></button>
        </div>
      </div>

      <div>
        <canvas ref={photoRef}></canvas>
        <button>close </button>
      </div>
    </>
  );
}

export default App;
