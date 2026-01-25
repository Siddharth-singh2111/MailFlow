import { Terminal, Code } from "lucide-react";

interface EmailEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function EmailEditor({
  value,
  onChange,
}: EmailEditorProps) {
  return (
    <div className="space-y-3 font-pixel-body">
      
      {/* Label with Icon */}
      <label className="flex items-center gap-2 font-pixel-header text-xs text-slate-700">
        <Code size={16} /> HTML_SOURCE_EDITOR
      </label>

      {/* Terminal Window Container */}
      <div className="bg-black border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)]">
        
        {/* Terminal Title Bar */}
        <div className="bg-slate-200 border-b-4 border-black px-3 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-black" />
            <span className="font-pixel-header text-[10px] text-black tracking-wider">
              ROOT@MAILFLOW:~
            </span>
          </div>
          {/* Fake Window Controls */}
          <div className="flex gap-1">
            <div className="w-3 h-3 bg-black"></div>
            <div className="w-3 h-3 bg-black"></div>
          </div>
        </div>

        {/* The Editor Area */}
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="<h1>Insert_Payload_Here</h1>"
          className="w-full min-h-[300px] bg-black text-green-400 p-4 font-pixel-body text-xl focus:outline-none placeholder-green-900/50 resize-y"
          spellCheck={false}
        />
        
        {/* Status Bar Footer */}
        <div className="bg-green-900 border-t-4 border-black px-3 py-1 flex justify-between items-center text-green-300 text-lg">
          <span>STATUS: RECORDING</span>
          <span className="animate-pulse">_</span>
        </div>
      </div>

      <p className="text-lg text-slate-500 flex items-center gap-2">
        <span className="text-pink-500 font-bold">NOTE:</span> 
        Tracking_Pixel automatically injected at compile time.
      </p>
    </div>
  );
}