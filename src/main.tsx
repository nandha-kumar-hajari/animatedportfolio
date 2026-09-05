import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import LayerApp from "./v2/LayerApp";
import "./styles/base.css";

// Second design direction lives alongside the first: /?v=2 renders it, so the
// shipped version is never at risk while it is being built.
const useLayer = new URLSearchParams(window.location.search).get("v") === "2";

createRoot(document.getElementById("root")!).render(
  <StrictMode>{useLayer ? <LayerApp /> : <App />}</StrictMode>,
);
