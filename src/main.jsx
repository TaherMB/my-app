import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ActionState from "./hooks-tests/ActionState.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    <hr />
    <ActionState />
  </StrictMode>
);
