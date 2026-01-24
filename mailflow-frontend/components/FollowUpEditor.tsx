interface FollowUpEditorProps {
  enabled: boolean;
  delayHours: number;
  followUpHtml: string;
  onEnabledChange: (v: boolean) => void;
  onDelayChange: (v: number) => void;
  onHtmlChange: (v: string) => void;
}

export default function FollowUpEditor({
  enabled,
  delayHours,
  followUpHtml,
  onEnabledChange,
  onDelayChange,
  onHtmlChange,
}: FollowUpEditorProps) {
  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => onEnabledChange(e.target.checked)}
        />
        Enable follow-up for unopened emails
      </label>

      {enabled && (
        <div className="bg-gray-50 border rounded-lg p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Send follow-up after (hours)
            </label>
            <input
              type="number"
              min={1}
              value={delayHours}
              onChange={(e) => onDelayChange(Number(e.target.value))}
              className="w-32 border rounded-md px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Follow-up Email Content (HTML)
            </label>
            <textarea
              value={followUpHtml}
              onChange={(e) => onHtmlChange(e.target.value)}
              placeholder="<p>Just checking in...</p>"
              className="w-full min-h-[140px] border rounded-md px-3 py-2 font-mono text-sm"
            />
          </div>
        </div>
      )}
    </div>
  );
}
