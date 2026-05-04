import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center text-center px-4">
      <h1 className="text-5xl font-bold text-gray-200">404</h1>
      <p className="mt-4 text-gray-500">Page not found.</p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-gray-800 px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors"
      >
        Back to Leaderboard
      </Link>
    </main>
  );
}
