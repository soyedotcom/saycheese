import { useState, useEffect, useContext } from "react";
import { PhotoContext } from "../context/PhotoContext";
import { Link } from "react-router";

const PhotoStack = () => {
  const { photos } = useContext(PhotoContext);
  const [randomAngle] = useState(() => Math.random() * 10);

  useEffect(() => {
    console.log(photos);
  }, [photos]);

  return (
    <>
      <section
        className={`relative flex-col items-center gap-5 lg:flex lg:h-full lg:w-[20vw] lg:p-5 ${
          photos.length === 0 ? "hidden" : "flex"
        }`}
      >
        <div className="relative isolate flex items-center justify-center w-20 h-24 lg:w-full lg:h-auto lg:flex-1 lg:min-h-0">
          {photos.map((photo, index) => {
            const angle = Math.floor(randomAngle);
            const rotation = index % 2 === 0 ? angle : -angle;

            return (
              <div
                key={index}
                style={{
                  transform: `rotate(${rotation}deg)`,
                  zIndex: index,
                }}
                className={`absolute w-[90%] bg-white rounded-xs p-1.5 pb-5 lg:p-3 lg:pb-12 shadow-md`}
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
          aria-label="Open gallery"
          className="absolute inset-0 z-10 lg:hidden"
        ></Link>

        <Link
          to="/gallery"
          aria-label="Open gallery"
          className="hidden lg:block shrink-0 w-full text-center bg-violet-400 rounded-md p-2 hover:cursor-pointer"
        >
          Save All
        </Link>
      </section>
    </>
  );
};

export default PhotoStack;
