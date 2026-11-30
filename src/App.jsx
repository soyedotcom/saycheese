import { useRef, useEffect, useState } from "react";
import "./App.css";

function App() {
  const videoRef = useRef(null);
  const photoRef = useRef(null);

  const [hasPhoto, setHasPhoto] = useState(false);

  const getVideo = () => {
    navigator.mediaDevices
      .getUserMedia({
        video: { width: 300, height: 300 },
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

  const takePhoto = () => {
    const width = 300;
    const height = 300;

    let video = videoRef.current;
    let photo = photoRef.current;

    photo.width = width;
    photo.height = height;

    let ctx = photo.getContext("2d");
    ctx.drawImage(video, 0, 0, width, height);

    setHasPhoto(true);
  };

  const closePhoto = () => {
    let photo = photoRef.current;
    let ctx = photo.getContext("2d");

    ctx.clearRect(0, 0, photo.width, photo.height);

    setHasPhoto(false);
  };

  useEffect(() => {
    getVideo();
  }, []);

  return (
    <>
      <main className="m-10 flex flex-col gap-10">
        <h1 className="text-center text-2xl my-10 font-bold">
          Come take a photo!
        </h1>

        <div id="camera" className="flex flex-col gap-10 items-center p-10">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="camera-preview"
          ></video>

          <button
            onClick={takePhoto}
            className="bg-red-500 rounded-full mt-auto outline-2 outline-offset-1 w-12 h-12 hover:cursor-pointer"
          ></button>
        </div>

        <div id="photo" className={"result" + (hasPhoto ? hasPhoto : "")}>
          <div>
            <canvas ref={photoRef}></canvas>
          </div>

          <button onClick={closePhoto} className="hover:cursor-pointer">
            Close
          </button>
        </div>
      </main>
    </>
  );
}

export default App;
