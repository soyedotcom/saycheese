import { Routes, Route } from "react-router";
import GalleryMain from "./pages/Gallery-main";
import Photobooth from "./pages/Photobooth";
import Home from "./pages/Home";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/photobooth" element={<Photobooth />} />
      <Route path="/gallery" element={<GalleryMain />} />
    </Routes>
  );
}

export default App;
