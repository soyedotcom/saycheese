import { useContext } from "react";
import { PhotoContext } from "../context/PhotoContext";

const GalleryMain = () => {
  const { photos } = useContext(PhotoContext);

  return (
    <>
      <main className=" flex justify-center m-3">
        <section className="grid grid-cols-4 gap-5">
          {photos.map((photo, index) => (
            <div className="bg-white p-3 pb-[8vh]">
              <img
                className="object-cover w-[18vw] max-w-60 aspect-square"
                src={photo}
                alt={`photo ${index}`}
              />
            </div>
          ))}
        </section>
      </main>
    </>
  );
};

export default GalleryMain;
