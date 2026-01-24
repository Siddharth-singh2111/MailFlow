// FILE: mailflow-frontend/app/dashboard/page.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getCampaigns } from "@/services/campaigns";
import { Plus, ChevronRight, BarChart2 } from "lucide-react";

interface Campaign {
  id: string;
  name: string;
  subject: string;
  status: string;
  createdAt: string;
  _count?: {
    emails: number;
  };
}

export default function DashboardPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCampaigns()
      .then((data) => setCampaigns(data))
      .catch(() => alert("Failed to load campaigns"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-10 text-center text-gray-500">Loading campaigns...</div>;
  }

  // State 1: No Campaigns (Show the Empty State)
  if (campaigns.length === 0) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-gray-600 mt-1">Get started by creating your first campaign</p>
        </div>

        <div className="bg-white border rounded-xl p-10 text-center space-y-6">
          <h2 className="text-xl font-medium">No campaigns yet</h2>
          <p className="text-gray-500 max-w-md mx-auto">
            Create an email campaign, upload recipients via CSV, track opens, and automate follow-ups.
          </p>
          <Link
            href="/campaigns/new"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700"
          >
            Create Campaign
          </Link>
        </div>
      </div>
    );
  }

  // State 2: List of Previous Campaigns
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage and track your email campaigns</p>
        </div>
        <Link
          href="/campaigns/new"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700"
        >
          <Plus size={18} />
          New Campaign
        </Link>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 font-medium text-gray-500 text-sm">Name</th>
              <th className="px-6 py-4 font-medium text-gray-500 text-sm">Status</th>
              <th className="px-6 py-4 font-medium text-gray-500 text-sm">Created</th>
              <th className="px-6 py-4 font-medium text-gray-500 text-sm">Emails Sent</th>
              <th className="px-6 py-4 font-medium text-gray-500 text-sm">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {campaigns.map((campaign) => (
              <tr key={campaign.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-medium text-gray-900">{campaign.name}</p>
                  <p className="text-sm text-gray-500 truncate max-w-xs">{campaign.subject}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {campaign.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {new Date(campaign.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {campaign._count?.emails || 0}
                </td>
                <td className="px-6 py-4">
                  <Link
                    href={`/campaigns/${campaign.id}`}
                    className="flex items-center gap-1 text-blue-600 hover:underline text-sm font-medium"
                  >
                    View Analytics <ChevronRight size={16} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}