import { useRef, useState, useEffect, useCallback } from "react";

const Camera = () => {
  const cameraRef = useRef(null);
  const [cameraActive, setCameraActive] = useState(false);

  const getCameraFeed = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: false })
      .then((stream) => {
        let cameraFeed = cameraRef.current;
        cameraFeed.srcObject = stream;
        cameraFeed.play();

        setCameraActive(true);
        console.log("camera initialized");
      })
      .catch((error) => {
        setCameraActive(false);
        console.error(`Unable to access camera: ${error}`);
      });
  };

  const takePhoto = useCallback(() => {
    try {
      if (cameraActive && cameraRef.current && photoRef.current) {
        const cameraFeed = cameraRef.current;
        const photo = photoRef.current;

        photo.width = cameraFeed.videoWidth;
        photo.height = cameraFeed.videoHeight;
        const context = photo.getContext("2d");

        context.translate(photo.width, 0);
        context.scale(-1, 1);
        context.drawImage(cameraFeed, 0, 0, photo.width, photo.height);

        const photoData = photo.toDataURL("image/png");
        console.log("photo captured");
        // console.log(`photo captured : ${photoData}`);

        addPhoto(photoData);
      }
    } catch (error) {
      console.error(`Unable to capture photo: ${error}`);
    }
  }, [cameraActive, addPhoto]);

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

  return (
    <div>
      <button
        onClick={getCameraFeed}
        className="hover:cursor-pointer bg-violet-400 p-2"
      >
        Start taking photos!
      </button>

      <section className="flex gap-10 items-center">
        <div className="bg-pink-300 w-70 h-70 flex flex-col">
          <div className="h-full">
            <video ref={cameraRef} className="object-cover h-full scale-x-[-1]">
              Allow camera access to take photos
            </video>
          </div>

          <div>
            <button
              onClick={(e) => {
                takePhoto();
                e.preventDefault();
              }}
              className="w-full bg-red-500 hover:cursor-pointer"
            >
              Take Photo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Camera;
