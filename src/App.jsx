import { useRef, useEffect, useState } from "react";
import "./App.css";

function App() {
  const cameraRef = useRef(null);
  const photoRef = useRef(null);

  const width = 400;
  const height = 400;

  const [hasPhoto, setHasPhoto] = useState(false);

  const getCameraFeed = () => {
    navigator.mediaDevices
      .getUserMedia({
        video: true,
        audio: false,
      })
      .then((stream) => {
        let video = cameraRef.current;
        video.srcObject = stream;
        video.play();
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const takePhoto = () => {
    let camera = cameraRef.current;
    let photo = photoRef.current;

    photo.width = width;
    photo.height = height;

    let ctx = photo.getContext("2d");
    ctx.drawImage(camera, 0, 0, width, height);

    setHasPhoto(true);
  };

  const clearPhoto = () => {
    let photo = photoRef.current;
    let ctx = photo.getContext("2d");

    ctx.clearRect(0, 0, width, height);

    setHasPhoto(false);
  };

  useEffect(() => {
    getCameraFeed();
  }, []);

  return (
    <>
      <main className="flex gap-10">
        <div className="flex flex-col gap-5 items-center p-10">
          <video
            ref={cameraRef}
            className="h-[400px] w-[400px] rounded-2xl"
          ></video>

          <button
            onClick={takePhoto}
            className="bg-red-500 rounded-full mt-auto outline-2 outline-offset-1 w-12 h-12 hover:cursor-pointer"
          ></button>
        </div>

        <div className="flex flex-col gap-10 items-center p-10">
          <div>
            <canvas
              ref={photoRef}
              className="rounded-2xl bg-red-500 w-[400px] aspect-square object-cover"
            ></canvas>
          </div>

          <button onClick={clearPhoto} className="hover:cursor-pointer">
            Close
          </button>
        </div>
      </main>
    </>
  );
}

export default App;
