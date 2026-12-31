import { useContext } from "react";
import { PhotoContext } from "../context/PhotoContext";

const Gallery = () => {
  const { photos } = useContext(PhotoContext);

  return (
    <>
      <main className="flex items-center justify-around w-screen h-screen p-10">
        {console.log(photos)}
        {photos.length > 0 ? (
          <section className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {photos.map((photo, index) => (
              <a
                key={index}
                href={photo}
                aria-label={"Download Photo"}
                download={`photo-${index + 1}`}
              >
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
        ) : (
          <p>There are no photos in gallery</p>
        )}
      </main>
    </>
  );
};

export default Gallery;
