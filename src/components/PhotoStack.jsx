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
      <section className="flex flex-col items-center h-full gap-5 p-5 w-[20vw]">
        <div className="relative flex flex-1 flex-col w-full min-h-0 h-[35vw] items-center justify-center">
          {photos.map((photo, index) => {
            const angle = Math.floor(randomAngle);
            const rotation = index % 2 === 0 ? angle : -angle;

            return (
              <div
                key={index}
                style={{ transform: `rotate(${rotation}deg)` }}
                className={`bg-white absolute rounded-xs p-3 pb-12 z-${index + 1} shadow-md`}
              >
                <img
                  className="object-cover w-full aspect-square rounded-xs"
                  src={photo}
                  alt={`photo ${index}`}
                />
              </div>

              // <div
              //   key={index}
              //   style={{ transform: `rotate(${rotation}deg)` }}
              //   className={`bg-white block rounded-xs p-3 pb-12 z-${index + 1} shadow-md`}
              // >
              //   <img
              //     className="object-cover w-full aspect-square rounded-xs"
              //     src={photo}
              //     alt={`photo ${index}`}
              //   />
              // </div>
            );
          })}
        </div>

        <Link
          to="/gallery"
          className="shrink-0 w-full text-center bg-violet-400 rounded-md p-2 hover:cursor-pointer"
        >
          Save All
        </Link>
      </section>
    </>
  );
};

export default PhotoStack;
