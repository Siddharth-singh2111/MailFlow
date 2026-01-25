"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  getCampaignAnalytics,
  uploadRecipients,
} from "@/services/campaigns";
import MetricCard from "@/components/MetricCard";
import { Activity, UploadCloud, FileSpreadsheet, RefreshCw, Send, AlertTriangle } from "lucide-react";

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
    <div className="max-w-6xl mx-auto space-y-10 font-pixel-body">
      
      {/* --- Retro Header --- */}
      <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <div className="flex items-center gap-3">
             <div className="bg-pink-500 p-2 border-2 border-black text-white">
                <Activity size={24} />
             </div>
             <h1 className="font-pixel-header text-2xl md:text-3xl">
               MISSION_ANALYTICS
             </h1>
           </div>
           <p className="text-slate-500 mt-2 text-lg pl-1">
             // Monitoring frequency: 10s // Status: LIVE
           </p>
        </div>

        <button
          onClick={handleManualRefresh}
          disabled={refreshing}
          className="flex items-center gap-2 bg-slate-100 hover:bg-green-400 hover:text-black border-4 border-black px-4 py-2 font-pixel-header text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all disabled:opacity-50"
        >
          <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
          {refreshing ? "SYNCING..." : "SYNC_DATA"}
        </button>
      </div>

      {/* --- Metrics Grid --- */}
      {analytics && (
        <div className="space-y-4 animate-in fade-in duration-500">
           <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <MetricCard
              label="TOTAL_DEPLOYED"
              value={analytics.totalSent}
            />
            <MetricCard
              label="TARGETS_ENGAGED"
              value={analytics.opened}
            />
            <MetricCard
              label="ENGAGEMENT_RATE"
              value={`${analytics.openRate}%`}
            />
            <MetricCard
              label="GHOST_CHASERS"
              value={analytics.followUpsSent}
            />
            <MetricCard
              label="AWAITING_INPUT"
              value={analytics.pending}
            />
          </div>

          <div className="flex items-center gap-2 text-slate-400 text-sm bg-slate-100 p-2 border-l-4 border-slate-300">
              <AlertTriangle size={14} />
              <span>NOTE: OPTICAL_SENSORS (IMAGES) REQUIRED FOR OPEN TRACKING. BLOCKERS MAY AFFECT DATA.</span>
           </div>
        </div>
      )}

      {/* --- Data Injection Module (Upload) --- */}
      <div className="border-4 border-black bg-slate-200 p-2 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="bg-white border-2 border-slate-400 p-6 md:p-8 space-y-6">
           
           {/* Section Title */}
           <div className="flex items-center gap-3 border-b-4 border-black pb-4">
              <UploadCloud size={24} className="text-blue-600" />
              <h2 className="font-pixel-header text-xl">DATA_INJECTION_MODULE</h2>
           </div>

           {/* Input Controls */}
           <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
              
              {/* Retro File Input */}
              <div className="flex-1 w-full">
                 <label className="block font-pixel-header text-xs mb-2 text-slate-600">SOURCE_FILE (.CSV)</label>
                 <input
                   type="file"
                   accept=".csv"
                   onChange={(e) => setFile(e.target.files?.[0] || null)}
                   className="block w-full text-slate-500
                     file:mr-4 file:py-3 file:px-6
                     file:border-4 file:border-black
                     file:text-xs file:font-pixel-header
                     file:bg-yellow-300 file:text-black
                     file:cursor-pointer
                     hover:file:bg-yellow-400
                     cursor-pointer bg-slate-50 border-4 border-slate-200 p-2 focus:outline-none"
                 />
              </div>

              {/* Execute Button */}
              <button
                onClick={handleSend}
                disabled={sending}
                className="w-full md:w-auto bg-pink-500 text-white font-pixel-header text-sm px-8 py-4 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all disabled:grayscale disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                 {sending ? "TRANSMITTING..." : (
                    <>
                       EXECUTE_UPLOAD <Send size={16} />
                    </>
                 )}
              </button>
           </div>

           {/* Helper Note */}
           <div className="bg-yellow-50 border-2 border-yellow-200 p-4 flex items-start md:items-center gap-3">
              <FileSpreadsheet className="text-yellow-600 shrink-0" size={20} />
              <p className="text-yellow-800 text-sm">
                 <strong>SYSTEM_REQUIREMENT:</strong> Source file must contain a header column labeled <code>email</code>. 
                 <span className="opacity-50 ml-1">(Case-insensitive)</span>
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}