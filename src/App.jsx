import { Routes, Route } from "react-router";
import Gallery from "./pages/Gallery";
import Photobooth from "./pages/Photobooth";
import Home from "./pages/Home";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/photobooth" element={<Photobooth />} />
      <Route path="/gallery" element={<Gallery />} />
    </Routes>
  );
}

export default App;
