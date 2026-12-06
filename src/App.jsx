import { useRef, useState, useEffect, useCallback } from "react";
import "./App.css";

function App() {
  const cameraRef = useRef(null);
  const photoRef = useRef(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [photos, setPhotos] = useState([]);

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

  const addPhoto = useCallback((photoData) => {
    try {
      if (!photoData) return;
      setPhotos((prev) => [...prev, photoData]);

      console.log("photo has been added");
    } catch (error) {
      console.error(`Unable to add photo: ${error}`);
    }
  }, []);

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

  const clearPhoto = () => {
    try {
      if (photoRef.current) {
        const photo = photoRef.current;
        const context = photo.getContext("2d");

        context.clearRect(0, 0, photo.width, photo.height);
      }

      console.log("photo cleared");
    } catch (error) {
      console.error(`Unable to clear photo: ${error}`);
    }
  };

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
    console.log(photos);
  }, [photos]);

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
              <video
                ref={cameraRef}
                className="object-cover h-full scale-x-[-1]"
              >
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

          <div className="bg-blue-300 w-70 h-70 flex flex-col">
            <canvas ref={photoRef} className="object-cover h-full">
              Photos will appear here
            </canvas>

            <div>
              <button
                onClick={(e) => {
                  clearPhoto();
                  e.preventDefault();
                }}
                className="w-full bg-red-500 hover:cursor-pointer"
              >
                Clear Photo
              </button>
            </div>
          </div>
        </section>

        <section className="bg-green-300 w-150 flex items-center p-5">
          <div className="grid grid-cols-3 gap-5">
            {photos.map((photo, index) => (
              <div key={index}>
                <img
                  className="object-cover aspect-square"
                  src={photo}
                  alt={`photo ${index + 1}`}
                />
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
