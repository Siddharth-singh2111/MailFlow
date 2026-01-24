"use client";

import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Get started by creating your first campaign
        </p>
      </div>

      <div className="bg-white border rounded-xl p-10 text-center space-y-6">
        <h2 className="text-xl font-medium">
          No campaigns yet
        </h2>

        <p className="text-gray-500 max-w-md mx-auto">
          Create an email campaign, upload recipients via CSV,
          track opens, and automate follow-ups.
        </p>

        <Link
          href="/campaigns/new"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700"
        >
          Create Campaign
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Feature
          title="CSV Campaigns"
          description="Upload recipients via CSV and send emails instantly."
        />
        <Feature
          title="Open Tracking"
          description="Track email opens using tracking pixels."
        />
        <Feature
          title="Smart Follow-ups"
          description="Automatically follow up with unopened recipients."
        />
      </div>
    </div>
  );
}

function Feature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white border rounded-xl p-6 text-center">
      <h3 className="font-medium text-lg">{title}</h3>
      <p className="text-sm text-gray-500 mt-2">
        {description}
      </p>
    </div>
  );
}
    