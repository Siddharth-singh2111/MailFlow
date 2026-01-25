"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createCampaign } from "@/services/campaigns";
import EmailEditor from "@/components/EmailEditor";
import FollowUpEditor from "@/components/FollowUpEditor";
import { Rocket, PenTool, Hash, Mail, FileText, Paperclip } from "lucide-react";

interface CampaignForm {
  name: string;
  subject: string;
  senderEmail: string;
}

export default function CreateCampaignPage() {
  const { register, handleSubmit } = useForm<CampaignForm>();
  const router = useRouter();

  const [emailHtml, setEmailHtml] = useState("");
  const [followUpEnabled, setFollowUpEnabled] = useState(false);
  const [followUpDelay, setFollowUpDelay] = useState(48);
  const [followUpHtml, setFollowUpHtml] = useState("");
  
  // 👇 NEW: State for attachment
  const [attachment, setAttachment] = useState<File | null>(null);
  
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: CampaignForm) => {
    if (!emailHtml.trim()) {
      alert("ERROR: PAYLOAD_MISSING // Email content is required");
      return;
    }

    if (followUpEnabled && !followUpHtml.trim()) {
      alert("ERROR: GHOST_PROTOCOL_EMPTY // Follow-up content is required");
      return;
    }

    try {
      setLoading(true);

      // 👇 NEW: Create FormData object
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("subject", data.subject);
      formData.append("senderEmail", data.senderEmail);
      formData.append("emailHtml", emailHtml);

      // Append File if it exists
      if (attachment) {
        formData.append("attachment", attachment);
      }

      // Append FollowUp (Must be stringified for FormData)
      if (followUpEnabled) {
        formData.append("followUp", JSON.stringify({
          enabled: true,
          delayHours: followUpDelay,
          followUpHtml,
        }));
      }

      const res = await createCampaign(formData);
      router.push(`/campaigns/${res.id}`);
    } catch (err) {
      console.error(err);
      alert("CRITICAL FAILURE: Could not initiate campaign.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 font-pixel-body pb-20">
      
      {/* Header */}
      <div>
        <h1 className="font-pixel-header text-3xl flex items-center gap-3">
          <Rocket className="text-pink-500" size={32} /> INITIATE_NEW_CAMPAIGN
        </h1>
        <p className="text-slate-500 text-xl mt-2 pl-1">
          Configure mission parameters and payload data.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 md:p-8 space-y-8 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-yellow-400 border-b-4 border-black"></div>

        {/* Section 1: Parameters */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b-4 border-black pb-2 mb-4">
             <Hash size={20} />
             <h2 className="font-pixel-header text-lg">MISSION_PARAMETERS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="font-pixel-header text-xs flex items-center gap-2 text-slate-600">
                 <PenTool size={14} /> INTERNAL_CODENAME
              </label>
              <input
                {...register("name", { required: true })}
                placeholder="e.g. OPERATION_SUMMER_SALE"
                className="w-full bg-slate-50 border-4 border-black p-3 font-pixel-body text-xl placeholder-slate-400 focus:outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="font-pixel-header text-xs flex items-center gap-2 text-slate-600">
                 <Mail size={14} /> TRANSMITTER_ID (FROM)
              </label>
              <input
                {...register("senderEmail", { required: true })}
                placeholder="noreply@hq.mailflow.com"
                className="w-full bg-slate-50 border-4 border-black p-3 font-pixel-body text-xl placeholder-slate-400 focus:outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="font-pixel-header text-xs flex items-center gap-2 text-slate-600">
               <FileText size={14} /> TRANSMISSION_HEADER (SUBJECT)
            </label>
            <input
              {...register("subject", { required: true })}
              placeholder="Start your mission today..."
              className="w-full bg-slate-50 border-4 border-black p-3 font-pixel-body text-xl placeholder-slate-400 focus:outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
            />
          </div>
        </div>

        {/* Section 2: Payload */}
        <div className="pt-4">
           <EmailEditor value={emailHtml} onChange={setEmailHtml} />
        </div>

        {/* 👇 NEW: Attachment Section */}
        <div className="pt-4 space-y-2">
          <label className="font-pixel-header text-xs flex items-center gap-2 text-slate-600">
            <Paperclip size={14} /> SECURE_ATTACHMENT (TRACKABLE PDF/IMG)
          </label>
          <div className="border-4 border-black bg-slate-100 p-4 flex items-center gap-4">
             <input
               type="file"
               onChange={(e) => setAttachment(e.target.files?.[0] || null)}
               className="block w-full text-slate-500
                 file:mr-4 file:py-2 file:px-4
                 file:border-4 file:border-black
                 file:text-xs file:font-pixel-header
                 file:bg-yellow-300 file:text-black
                 file:cursor-pointer hover:file:bg-yellow-400
                 cursor-pointer focus:outline-none"
             />
          </div>
          <p className="text-xs text-slate-400 font-pixel-body">
             * This file will be hosted on our secure server. Users must click "DOWNLOAD" to view it, guaranteeing an OPEN tracking event.
          </p>
        </div>

        {/* Section 3: Automation */}
        <div className="pt-4">
           <FollowUpEditor
            enabled={followUpEnabled}
            delayHours={followUpDelay}
            followUpHtml={followUpHtml}
            onEnabledChange={setFollowUpEnabled}
            onDelayChange={setFollowUpDelay}
            onHtmlChange={setFollowUpHtml}
          />
        </div>

        {/* Submit */}
        <div className="pt-8 flex justify-end border-t-4 border-black/10">
          <button
            type="submit"
            disabled={loading}
            className="bg-green-500 text-black font-pixel-header text-sm px-8 py-4 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? "INITIALIZING..." : (
              <>
                LAUNCH_MISSION <Rocket size={18} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}