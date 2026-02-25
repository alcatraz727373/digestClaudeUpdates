import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h1 className="mb-2 text-4xl font-bold text-gray-900 dark:text-white">
        404
      </h1>
      <p className="mb-6 text-gray-500 dark:text-gray-400">
        This digest doesn&apos;t exist yet.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-amber-700"
      >
        Back to Home
      </Link>
    </div>
  );
}
