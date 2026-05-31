

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 px-4 py-4 bg-white shadow">

        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-center sm:text-left">
          My Next.js App
        </h1>

        <Link href="/login" className="w-full sm:w-auto">
          <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition">
            Login
          </button>
        </Link>

      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col justify-center items-center text-center px-4">

        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold">
          Welcome 👋
        </h2>

        <p className="mt-2 text-sm sm:text-base md:text-lg text-gray-600 max-w-md">
          This is the home page application. It is fully responsive for mobile, tablet, and desktop devices.
        </p>

      </main>

    </div>
  );
}