import { Routes, Route } from "react-router";
import Photobooth from "./pages/Photobooth";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Photobooth />}></Route>
    </Routes>
  );
}

export default App;
