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
    <div className="flex flex-col gap-5 items-center">
      <section className="flex gap-10 items-center">
        <div className="flex flex-col items-center gap-5">
          <h1>SMILE AND SAY CHEESE</h1>

          <div className="flex justify-center items-center relative w-[35vw] overflow-hidden aspect-square rounded-xl bg-black">
            <video
              ref={cameraRef}
              style={{ filter: filters[filter] }}
              className="absolute inset-0 object-cover rounded-xl w-full h-full scale-x-[-1]"
            ></video>
          </div>

          <div>
            {cameraActive ? (
              <button
                onClick={(e) => {
                  takePhoto();
                  e.preventDefault();
                }}
                className="bg-red-500 rounded-full mt-auto outline-2 outline-offset-2 w-12 h-12 hover:cursor-pointer"
              ></button>
            ) : (
              <button
                onClick={getCameraFeed}
                className="hover:cursor-pointer bg-violet-400 p-2 rounded-md"
              >
                Start taking photos!
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Camera;
