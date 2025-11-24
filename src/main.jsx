import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Blob from "./Blob.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Blob />
  </StrictMode>
);
