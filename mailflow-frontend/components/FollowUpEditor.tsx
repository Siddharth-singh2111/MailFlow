import { Ghost, Clock, ToggleLeft, ToggleRight, Terminal, Zap } from "lucide-react";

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
    <div className="font-pixel-body border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white overflow-hidden mt-8">
      
      {/* --- Toggle Header --- */}
      <div 
        onClick={() => onEnabledChange(!enabled)}
        className={`cursor-pointer p-4 md:p-6 flex items-center justify-between border-b-4 border-black transition-all hover:brightness-110 ${
          enabled ? "bg-pink-500 text-white" : "bg-slate-100 text-slate-500"
        }`}
      >
        <div className="flex items-center gap-4">
          <div className={`border-2 border-black p-2 bg-white ${enabled ? "text-pink-500" : "text-slate-400"}`}>
            <Ghost size={24} />
          </div>
          <div>
            <h3 className="font-pixel-header text-sm md:text-base leading-none">
              GHOST_PROTOCOL
            </h3>
            <p className="text-lg opacity-90 mt-1">
              {enabled ? "Automated_Chase_Sequence: ONLINE" : "Automated_Chase_Sequence: OFFLINE"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
           <span className="font-pixel-header text-xs hidden md:inline">
             {enabled ? "SYSTEM_ARMED" : "SYSTEM_IDLE"}
           </span>
           {enabled ? (
             <ToggleRight size={48} className="text-white fill-current" />
           ) : (
             <ToggleLeft size={48} className="text-slate-400" />
           )}
        </div>
      </div>

      {/* --- Configuration Panel (Only Visible when Enabled) --- */}
      {enabled && (
        <div className="p-6 bg-pink-50 space-y-6 animate-in slide-in-from-top-4 duration-300">
          
          {/* Delay Setting */}
          <div className="space-y-2">
            <label className="font-pixel-header text-xs flex items-center gap-2 text-pink-900">
               <Clock size={16} /> LATENCY_TIMER (HOURS)
            </label>
            <div className="flex items-center gap-4">
              <input
                type="number"
                min={1}
                value={delayHours}
                onChange={(e) => onDelayChange(Number(e.target.value))}
                className="w-32 bg-white border-4 border-black p-3 font-pixel-body text-2xl focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
              />
              <span className="text-pink-700 text-lg">
                // Time to wait before engaging target
              </span>
            </div>
          </div>

          {/* Mini Terminal Editor */}
          <div className="space-y-2">
            <label className="font-pixel-header text-xs flex items-center gap-2 text-pink-900">
               <Zap size={16} /> FOLLOW_UP_PAYLOAD
            </label>
            
            <div className="bg-black border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
              {/* Mini Terminal Header */}
              <div className="bg-pink-900 px-3 py-1 flex items-center gap-2 border-b-4 border-black">
                 <Terminal size={12} className="text-pink-200" />
                 <span className="text-pink-200 text-sm">SUBROUTINE_EDITOR</span>
              </div>
              
              <textarea
                value={followUpHtml}
                onChange={(e) => onHtmlChange(e.target.value)}
                placeholder="<p>Just checking if you saw my last email...</p>"
                className="w-full min-h-[160px] bg-black text-pink-400 p-4 font-pixel-body text-xl focus:outline-none placeholder-pink-900/50 resize-y"
                spellCheck={false}
              />
            </div>
            <p className="text-pink-700/70 text-sm">
              * This message executes if the primary target fails to open the initial packet.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}