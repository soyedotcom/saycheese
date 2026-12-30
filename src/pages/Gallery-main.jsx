import { useContext } from "react";
import { PhotoContext } from "../context/PhotoContext";

const GalleryMain = () => {
  const { photos } = useContext(PhotoContext);

  return (
    <>
      <main>
        <section>
          {photos.map((photo, index) => {
            return (
              <div>
                <img
                  className="object-cover w-[18vw] max-w-60 aspect-square"
                  src={photo}
                  alt={`photo ${index}`}
                />
              </div>
            );
          })}
        </section>
      </main>
    </>
  );
};

export default GalleryMain;
