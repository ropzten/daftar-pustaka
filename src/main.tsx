import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Home from "./Home";
import "./site.css";

const el = document.getElementById("root");
if (!el) throw new Error("Missing #root");
createRoot(el).render(
  <StrictMode>
    <Home />
  </StrictMode>,
);
