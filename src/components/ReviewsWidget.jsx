
import { useState } from "react";

export default function ReviewsWidget() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error("boom");
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow">
      <h2 className="text-lg font-semibold text-slate-800">
        Reviews Widget
      </h2>

      <p className="mt-2 text-sm text-slate-600">
        This widget demonstrates how an Error Boundary catches rendering errors.
      </p>

      <label className="mt-4 flex items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={shouldCrash}
          onChange={(event) => setShouldCrash(event.target.checked)}
        />
        Simulate a rendering error
      </label>
    </div>
  );
}
