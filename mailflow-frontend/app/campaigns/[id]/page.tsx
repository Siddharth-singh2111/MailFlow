"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  getCampaignAnalytics,
  uploadRecipients,
} from "@/services/campaigns";
import MetricCard from "@/components/MetricCard";

interface Analytics {
  totalSent: number;
  opened: number;
  openRate: number;
  followUpsSent: number;
  pending: number;
}

export default function CampaignDetailsPage() {
  const params = useParams();
  const campaignId = params.id as string;

  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // 🔁 Poll analytics every 10 seconds
  useEffect(() => {
    let interval: NodeJS.Timeout;

    const fetchAnalytics = async () => {
      try {
        const data = await getCampaignAnalytics(campaignId);
        setAnalytics(data);
      } catch {
        // silent fail, retry next poll
      }
    };

    fetchAnalytics();
    interval = setInterval(fetchAnalytics, 10000);

    return () => clearInterval(interval);
  }, [campaignId]);

  const handleManualRefresh = async () => {
    setRefreshing(true);
    const data = await getCampaignAnalytics(campaignId);
    setAnalytics(data);
    setRefreshing(false);
  };

  const handleSend = async () => {
    if (!file) {
      alert("Please upload a CSV file first");
      return;
    }

    try {
      setSending(true);
      await uploadRecipients(campaignId, file);
      alert("Campaign sent. Analytics will update shortly.");
      const updated = await getCampaignAnalytics(campaignId);
      setAnalytics(updated);
    } catch {
      alert("Failed to send campaign");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold">
            Campaign Analytics
          </h1>
          <p className="text-gray-600 mt-1">
            Monitor email performance and engagement
          </p>
        </div>

        <button
          onClick={handleManualRefresh}
          disabled={refreshing}
          className="border px-4 py-2 rounded-md text-sm hover:bg-gray-100 disabled:opacity-60"
        >
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Metrics */}
      {analytics && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <MetricCard
              label="Total Sent"
              value={analytics.totalSent}
            />
            <MetricCard
              label="Opened"
              value={analytics.opened}
            />
            <MetricCard
              label="Open Rate"
              value={`${analytics.openRate}%`}
            />
            <MetricCard
              label="Follow-ups Sent"
              value={analytics.followUpsSent}
            />
            <MetricCard
              label="Pending"
              value={analytics.pending}
            />
          </div>

          <p className="text-xs text-gray-500">
            Open tracking relies on image loading. Some email clients
            block images by default.
          </p>
        </>
      )}

      {/* CSV Upload */}
      <div className="bg-white border rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-medium">
          Send Campaign
        </h2>

        <input
          type="file"
          accept=".csv"
          onChange={(e) =>
            setFile(e.target.files?.[0] || null)
          }
        />

        <button
          onClick={handleSend}
          disabled={sending}
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 disabled:opacity-60"
        >
          {sending ? "Sending..." : "Upload CSV & Send"}
        </button>

        <p className="text-xs text-gray-500">
          CSV must contain a column named <strong>email</strong>.
        </p>
      </div>
    </div>
  );
}
  