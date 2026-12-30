import { useContext } from "react";
import { PhotoContext } from "../context/PhotoContext";

const GalleryMain = () => {
  const { photos } = useContext(PhotoContext);

  return (
    <>
      <main className=" flex justify-center m-3">
        <section className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <a href={photo} download={`photo-${index + 1}`}>
              <div className="bg-white p-3 pb-[8vh]">
                <img
                  className="object-cover w-[18vw] max-w-60 aspect-square"
                  src={photo}
                  alt={`photo ${index + 1}`}
                />
              </div>
            </a>
          ))}
        </section>
      </main>
    </>
  );
};

export default GalleryMain;
