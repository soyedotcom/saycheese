import { useContext } from "react";
import { PhotoContext } from "../context/PhotoContext";
import { Link } from "react-router";
import NavBar from "../components/NavBar";

const Gallery = () => {
  const { photos } = useContext(PhotoContext);

  return (
    <>
      <main className="flex flex-col h-dvh w-screen gap-5">
        <NavBar />

        {photos.length > 0 ? (
          <section className="grid grid-cols-2 gap-5 w-full mx-auto px-10 pb-10 md:grid-cols-3 lg:grid-cols-5">
            {photos.map((photo, index) => (
              <a
                key={index}
                href={photo}
                aria-label={"Download Photo"}
                download={`photo-${index + 1}`}
              >
                <div className="bg-white block p-3 pb-12 shadow-md rounded-xs hover:scale-110 transition-transform">
                  <img
                    className="object-cover w-full aspect-square rounded-xs"
                    src={photo}
                    alt={`photo ${index + 1}`}
                  />
                </div>
              </a>
            ))}
          </section>
        ) : (
          <section className="flex flex-1 flex-col items-center justify-center text-center gap-20">
            <p className="text-3xl md:text-6xl">
              There are no photos in gallery
            </p>

            <Link
              to="/photobooth"
              className="text-center bg-violet-400 rounded-md px-4 py-2 hover:cursor-pointer"
            >
              Take a photo now!
            </Link>
          </section>
        )}
      </main>
    </>
  );
};

export default Gallery;
