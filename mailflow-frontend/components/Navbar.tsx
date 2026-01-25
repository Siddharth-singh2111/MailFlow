"use client";

import { useRouter } from "next/navigation";
import { LogOut, Cpu, Activity } from "lucide-react";

export default function Navbar() {
  const router = useRouter();

  return (
    <header className="h-20 bg-white border-b-4 border-black px-6 flex items-center justify-between sticky top-0 z-50">
      
      {/* Left: Branding & Status */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-black flex items-center justify-center border-2 border-slate-500">
          <Cpu className="text-green-400 w-6 h-6 animate-pulse" />
        </div>
        
        <div>
          <h1 className="font-pixel-header text-xl tracking-tight leading-none flex items-center gap-2">
            MAILFLOW_OS <span className="text-[10px] bg-green-500 text-black px-1">v1.0</span>
          </h1>
          <div className="flex items-center gap-2 mt-1">
             <Activity size={12} className="text-green-600" />
             <p className="font-pixel-body text-xs text-slate-500">SYSTEM STATUS: ONLINE</p>
          </div>
        </div>
      </div>

      {/* Right: Logout Action */}
      <button
        onClick={() => {
          localStorage.removeItem("token");
          router.push("/login");
        }}
        className="group flex items-center gap-2 font-pixel-header text-[10px] md:text-xs bg-slate-100 hover:bg-red-500 hover:text-white text-black border-4 border-black px-4 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
      >
        <LogOut size={14} />
        <span className="hidden md:inline">TERMINATE_SESSION</span>
      </button>
    </header>
  );
}