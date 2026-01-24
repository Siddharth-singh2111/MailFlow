"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold">MailFlow</h1>
        <p className="text-gray-600 max-w-md mx-auto">
          Smart email campaigns with automatic follow-ups and live tracking.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/login" className="bg-blue-600 text-white px-6 py-3 rounded-lg">
            Login
          </Link>
          <Link href="/register" className="border px-6 py-3 rounded-lg">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}
