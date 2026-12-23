import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./input.css";

function App() {
  return (
    <div>
      <h1>LingoBoost is running with React!</h1>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
