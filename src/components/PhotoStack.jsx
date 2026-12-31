import { useState, useEffect, useContext } from "react";
import { PhotoContext } from "../context/PhotoContext";
import { Link } from "react-router";

const PhotoStack = () => {
  const { photos } = useContext(PhotoContext);

  useEffect(() => {
    console.log(photos);
  }, [photos]);

  const [randomAngle] = useState(() => Math.random() * 10);

  return (
    <>
      <section className="flex flex-col items-center gap-5 h-full ">
        <div className="relative flex flex-col gap-5 p-5 w-full h-full items-center justify-center">
          {photos.map((photo, index) => {
            const angle = Math.floor(randomAngle);
            const rotation = index % 2 === 0 ? angle : -angle;

            return (
              <div
                key={index}
                style={{ transform: `rotate(${rotation}deg)` }}
                className={`bg-white absolute p-3 pb-[5vh] z${index + 1} shadow-md`}
              >
                <img
                  className="object-cover w-[18vw] max-w-60 aspect-square"
                  src={photo}
                  alt={`photo ${index}`}
                />
              </div>
            );
          })}
        </div>

        <Link
          to="/gallery"
          className="w-full text-center bg-violet-400 rounded-md p-2 hover:cursor-pointer"
        >
          Save All
        </Link>
      </section>
    </>
  );
};

export default PhotoStack;
