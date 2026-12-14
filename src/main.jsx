
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";

import App from "./App.jsx";
import WidgetFallback from "./components/WidgetFallback.jsx";

import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary
      FallbackComponent={WidgetFallback}
      onError={(error) => console.error("Application error:", error)}
    >
      <App />
    </ErrorBoundary>
  </StrictMode>
);
