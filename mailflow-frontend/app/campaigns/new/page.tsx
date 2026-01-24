"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createCampaign } from "@/services/campaigns";
import EmailEditor from "@/components/EmailEditor";
import FollowUpEditor from "@/components/FollowUpEditor";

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
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: CampaignForm) => {
    if (!emailHtml.trim()) {
      alert("Email content is required");
      return;
    }

    if (followUpEnabled && !followUpHtml.trim()) {
      alert("Follow-up email content is required");
      return;
    }

    try {
      setLoading(true);

      const payload: any = {
        name: data.name,
        subject: data.subject,
        senderEmail: data.senderEmail,
        emailHtml,
      };

      if (followUpEnabled) {
        payload.followUp = {
          enabled: true,
          delayHours: followUpDelay,
          followUpHtml,
        };
      }

      const res = await createCampaign(payload);
      router.push(`/campaigns/${res.id}`);
    } catch {
      alert("Failed to create campaign");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Create Campaign</h1>
        <p className="text-gray-600 mt-1">
          Design your email and configure automation
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white border rounded-xl p-8 space-y-6"
      >
        {/* Campaign Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            {...register("name", { required: true })}
            placeholder="Campaign name"
            className="border rounded-md px-3 py-2"
          />
          <input
            {...register("senderEmail", { required: true })}
            placeholder="Sender email"
            className="border rounded-md px-3 py-2"
          />
        </div>

        <input
          {...register("subject", { required: true })}
          placeholder="Email subject"
          className="border rounded-md px-3 py-2 w-full"
        />

        {/* Email Editor */}
        <EmailEditor value={emailHtml} onChange={setEmailHtml} />

        {/* Follow-up Automation */}
        <FollowUpEditor
          enabled={followUpEnabled}
          delayHours={followUpDelay}
          followUpHtml={followUpHtml}
          onEnabledChange={setFollowUpEnabled}
          onDelayChange={setFollowUpDelay}
          onHtmlChange={setFollowUpHtml}
        />

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Campaign"}
          </button>
        </div>
      </form>
    </div>
  );
}
