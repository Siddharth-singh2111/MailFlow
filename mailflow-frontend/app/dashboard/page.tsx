"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getCampaigns } from "@/services/campaigns";
import { Plus, ChevronRight, HardDrive, TerminalSquare, AlertTriangle } from "lucide-react";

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

  // --- Loading State (Retro Terminal Style) ---
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] font-pixel-body">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <TerminalSquare className="w-12 h-12 text-green-500" />
          <p className="text-xl text-green-600">FETCHING_SYSTEM_DATA...</p>
        </div>
      </div>
    );
  }

  // --- State 1: No Campaigns (Empty State) ---
  if (campaigns.length === 0) {
    return (
      <div className="space-y-8 font-pixel-body">
        <div>
          <h1 className="font-pixel-header text-3xl">COMMAND_CENTER</h1>
          <p className="text-slate-500 text-xl mt-2">System initialized. Waiting for input.</p>
        </div>

        <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-12 text-center space-y-6 max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-pink-100 border-4 border-black flex items-center justify-center mx-auto shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <AlertTriangle className="w-8 h-8 text-pink-500" />
          </div>
          
          <h2 className="font-pixel-header text-xl">NO_MISSIONS_FOUND</h2>
          <p className="text-xl text-slate-500 max-w-md mx-auto leading-relaxed">
            Your campaign log is empty. Initiate your first email deployment sequence to begin tracking.
          </p>

          <Link
            href="/campaigns/new"
            className="inline-flex items-center gap-2 bg-green-500 text-black font-pixel-header text-xs px-8 py-4 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
          >
            <Plus size={16} /> INITIATE_CAMPAIGN
          </Link>
        </div>
      </div>
    );
  }

  // --- State 2: List of Campaigns (Retro Data Grid) ---
  return (
    <div className="space-y-8 font-pixel-body">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b-4 border-black pb-6 bg-white p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div>
          <h1 className="font-pixel-header text-2xl md:text-3xl flex items-center gap-3">
             <HardDrive className="w-8 h-8" /> CAMPAIGN_LOGS
          </h1>
          <p className="text-slate-500 text-lg mt-2">Manage your active deployments.</p>
        </div>
        <Link
          href="/campaigns/new"
          className="flex items-center gap-2 bg-pink-500 text-white font-pixel-header text-xs px-6 py-3 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          <Plus size={14} /> NEW_MISSION
        </Link>
      </div>

      {/* Retro Table */}
      <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-100 border-b-4 border-black font-pixel-header text-xs">
            <tr>
              <th className="px-6 py-4 border-r-4 border-black w-1/3">CAMPAIGN_ID</th>
              <th className="px-6 py-4 border-r-4 border-black">STATUS</th>
              <th className="px-6 py-4 border-r-4 border-black">DATE_INIT</th>
              <th className="px-6 py-4 border-r-4 border-black">SENT_COUNT</th>
              <th className="px-6 py-4">ACCESS</th>
            </tr>
          </thead>
          <tbody className="divide-y-4 divide-black text-xl">
            {campaigns.map((campaign) => (
              <tr key={campaign.id} className="hover:bg-yellow-50 transition-colors group">
                {/* Name & Subject */}
                <td className="px-6 py-4 border-r-4 border-black">
                  <p className="font-bold text-black group-hover:text-pink-600 transition-colors">
                    {campaign.name}
                  </p>
                  <p className="text-lg text-slate-500 truncate max-w-xs font-mono">
                    {`>> ${campaign.subject}`}
                  </p>
                </td>

                {/* Status Badge */}
                <td className="px-6 py-4 border-r-4 border-black">
                  <span className={`
                    inline-block px-3 py-1 font-pixel-header text-[10px] border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.5)]
                    ${campaign.status === 'SENT' ? 'bg-green-400 text-black' : 
                      campaign.status === 'COMPLETED' ? 'bg-slate-300 text-slate-600' : 
                      'bg-yellow-300 text-black'}
                  `}>
                    {campaign.status}
                  </span>
                </td>

                {/* Date */}
                <td className="px-6 py-4 border-r-4 border-black font-mono text-slate-600">
                  {new Date(campaign.createdAt).toLocaleDateString()}
                </td>

                {/* Count */}
                <td className="px-6 py-4 border-r-4 border-black font-mono">
                  {String(campaign._count?.emails || 0).padStart(3, '0')}
                </td>

                {/* Action Button */}
                <td className="px-6 py-4">
                  <Link
                    href={`/campaigns/${campaign.id}`}
                    className="inline-flex items-center gap-2 text-black font-bold hover:text-pink-600 hover:underline decoration-4 underline-offset-4"
                  >
                    VIEW_DATA <ChevronRight size={20} />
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