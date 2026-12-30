import { useCallback, useState } from "react";
import { PhotoContext } from "./PhotoContext";

export function PhotoProvider({ children }) {
  const [photos, setPhotos] = useState([]);

  const addPhoto = useCallback((photoData) => {
    try {
      if (!photoData) return;
      setPhotos((prev) => [...prev, photoData]);

      console.log("photo has been added");
    } catch (error) {
      console.error(`Unable to add photo: ${error}`);
    }
  }, []);

  const value = { photos, addPhoto };

  return (
    <PhotoContext.Provider value={value}>{children}</PhotoContext.Provider>
  );
}
