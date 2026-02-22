import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-9xl font-bold text-primary/15 select-none leading-none">
          404
        </p>
        <h1 className="text-3xl font-bold mt-4 mb-2">Page Not Found</h1>
        <p className="text-muted text-base mb-8 max-w-sm mx-auto">
          Looks like this page doesn&apos;t exist. It may have been moved or deleted.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
