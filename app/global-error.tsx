"use client";

import { useEffect } from "react";

export default function GlobalError({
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
    <html lang="en" className="dark">
      <body className="bg-black text-white antialiased">
        <div className="min-h-screen flex items-center justify-center px-6">
          <div className="max-w-xl w-full text-center">
            <h2 className="text-2xl md:text-4xl font-light tracking-tight mb-4">
              Application error.
            </h2>
            <p className="text-sm md:text-base opacity-60 mb-10">
              Please try again.
            </p>
            <button
              onClick={reset}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/20 hover:border-white/50 hover:bg-white/5 transition-all duration-300"
            >
              Reload
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
