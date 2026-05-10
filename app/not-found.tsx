export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-xl w-full text-center">
        <h2 className="text-2xl md:text-4xl font-light tracking-tight mb-4">
          Page not found.
        </h2>
        <p className="text-sm md:text-base opacity-60">
          The page you are looking for doesn’t exist.
        </p>
      </div>
    </div>
  );
}
