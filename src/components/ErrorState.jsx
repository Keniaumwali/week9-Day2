export default function ErrorState({
  error,
  onRetry,
  title = "Something went wrong",
}) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-md rounded-xl border border-blue-200 bg-blue-50 p-6 text-center"
    >
      <h2 className="font-semibold text-blue-900">{title}</h2>

      <p className="mt-1 text-sm text-blue-800">
        {error?.message || error || "We couldn't load the information. Please try again."}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Try again
        </button>
      )}
    </div>
  );
}