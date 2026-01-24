interface EmailEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function EmailEditor({
  value,
  onChange,
}: EmailEditorProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        Email Content (HTML)
      </label>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="<h1>Hello</h1>"
        className="w-full min-h-[220px] border rounded-md px-3 py-2 font-mono text-sm focus:ring-2 focus:ring-blue-500"
      />

      <p className="text-xs text-gray-500">
        Tracking pixel will be injected automatically.
      </p>
    </div>
  );
}
