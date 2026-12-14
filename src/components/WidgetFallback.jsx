
export default function WidgetFallback({
  error,
  resetErrorBoundary,
}) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm"
    >
      <p className="font-medium text-blue-900">
        This section couldn't be displayed.
      </p>

      <p className="mt-1 text-blue-800">
        {error.message}
      </p>

      <button
        onClick={resetErrorBoundary}
        className="mt-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Try again
      </button>
    </div>
  );
}
