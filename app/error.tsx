"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-xl w-full text-center">
        <h2 className="text-2xl md:text-4xl font-light tracking-tight mb-4">
          Something went wrong.
        </h2>
        <p className="text-sm md:text-base opacity-60 mb-10">
          Try refreshing the page, or click the button below to retry.
        </p>
        <button
          onClick={reset}
          className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/20 hover:border-white/50 hover:bg-white/5 transition-all duration-300"
        >
          Retry
        </button>
      </div>
    </div>
  );
}
