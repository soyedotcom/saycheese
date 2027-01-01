import { useRef, useState, useEffect, useCallback, useContext } from "react";
import { PhotoContext } from "../context/PhotoContext";
import { filters } from "../utils/filters";

const Camera = ({ filter }) => {
  const { addPhoto } = useContext(PhotoContext);
  const cameraRef = useRef(null);
  const streamRef = useRef(null);
  const [cameraActive, setCameraActive] = useState(false);

  const getCameraFeed = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });
      streamRef.current = stream;
      let cameraFeed = cameraRef.current;
      cameraFeed.srcObject = stream;
      await cameraFeed.play();

      setCameraActive(true);
      console.log("camera initialized");
    } catch (error) {
      setCameraActive(false);
      console.error(`Unable to access camera: ${error}`);
    }
  };

  const takePhoto = useCallback(() => {
    try {
      if (cameraActive && cameraRef.current) {
        const cameraFeed = cameraRef.current;
        const canvas = document.createElement("canvas");

        canvas.width = cameraFeed.videoWidth;
        canvas.height = cameraFeed.videoHeight;

        const context = canvas.getContext("2d");

        context.filter = filters[filter];
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        context.drawImage(cameraFeed, 0, 0, canvas.width, canvas.height);

        const photoData = canvas.toDataURL("image/png");
        addPhoto(photoData);
        console.log("photo captured");
        // console.log(`photo captured : ${photoData}`);
      }
    } catch (error) {
      console.error(`Unable to capture photo: ${error}`);
    }
  }, [cameraActive, addPhoto, filter]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.code === "Space" && !event.repeat) {
        event.preventDefault();
        takePhoto();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [takePhoto]);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, []);

  return (
    <div className="relative h-full w-full min-h-0 lg:flex lg:flex-col lg:items-center lg:justify-center lg:gap-5">
      <div className="absolute inset-0 overflow-hidden bg-black lg:static lg:w-[35vw] lg:aspect-square lg:rounded-xl">
        <video
          ref={cameraRef}
          style={{ filter: filters[filter] }}
          className="absolute lg:static inset-0 object-cover lg:rounded-xl w-full h-full scale-x-[-1]"
        ></video>
      </div>

      <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center pointer-events-none lg:static lg:pointer-events-auto">
        {cameraActive ? (
          <button
            onClick={(e) => {
              takePhoto();
              e.preventDefault();
            }}
            className="pointer-events-auto bg-red-500 rounded-full outline-2 outline-offset-2 outline-white lg:outline-current w-12 h-12 hover:cursor-pointer"
          ></button>
        ) : (
          <button
            onClick={getCameraFeed}
            className="hover:cursor-pointer bg-violet-400 p-2 rounded-md pointer-events-auto"
          >
            Start taking photos!
          </button>
        )}
      </div>
    </div>
  );
};

export default Camera;
