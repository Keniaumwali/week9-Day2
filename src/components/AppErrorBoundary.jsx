
import { ErrorBoundary } from "react-error-boundary";
import WidgetFallback from "./WidgetFallback";

export default function AppErrorBoundary({ children }) {
  return (
    <ErrorBoundary
      FallbackComponent={WidgetFallback}
      onError={(error) => console.error("Application error:", error)}
    >
      {children}
    </ErrorBoundary>
  );
}
