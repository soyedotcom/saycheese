import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { PhotoProvider } from "./context/PhotoProvider.jsx";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <PhotoProvider>
      <App />
    </PhotoProvider>
  </BrowserRouter>,
);
