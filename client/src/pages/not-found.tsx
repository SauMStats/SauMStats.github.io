// CHANGED (29 Dec 2026): visitor-friendly 404 page (was showing a developer message)
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] w-full flex items-center justify-center bg-white dark:bg-gray-900 px-6">
      <div className="text-center max-w-md">
        <p className="font-display text-6xl font-semibold text-[#003366] dark:text-sky-300">404</p>
        <h1 className="mt-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Page not found</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#003366] dark:text-sky-300 hover:underline underline-offset-4"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>
      </div>
    </div>
  );
}
