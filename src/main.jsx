import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App1 from "./App.jsx";

const reactRootNode = document.getElementById("root");

const root = createRoot(reactRootNode);

root.render(
  <StrictMode>
    <App1 />
  </StrictMode>
);
