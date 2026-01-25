"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Mail, HardDrive, Cpu, ShieldAlert } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const navItem = (
    href: string,
    label: string,
    Icon: any
  ) => {
    const isActive = pathname === href;
    
    return (
      <Link
        href={href}
        className={`
          group flex items-center gap-3 px-4 py-4 border-4 border-black transition-all duration-150
          ${isActive 
            ? "bg-pink-500 text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] translate-x-[-2px] translate-y-[-2px]" 
            : "bg-white text-slate-700 hover:bg-green-400 hover:text-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px]"
          }
        `}
      >
        <Icon size={20} className={isActive ? "animate-pulse" : ""} />
        <span className="font-pixel-header text-[10px] tracking-widest">{label}</span>
      </Link>
    );
  };

  return (
    <aside className="w-72 bg-slate-100 border-r-4 border-black flex flex-col h-[calc(100vh-80px)] sticky top-20">
      
      {/* --- Navigation Modules --- */}
      <div className="p-6 space-y-4 flex-1">
        <p className="font-pixel-body text-slate-500 mb-2 pl-1">:: DIRECTORY_ROOT</p>
        
        {navItem("/dashboard", "COMMAND_CENTER", LayoutDashboard)}
        {navItem("/campaigns/new", "NEW_OPERATION", Mail)}
        
        {/* Placeholder for future features */}
        <div className="opacity-50 pointer-events-none grayscale">
            {navItem("#", "AUDIENCE_DB", HardDrive)}
        </div>
      </div>

      {/* --- Fake System Diagnostics (Footer) --- */}
      <div className="p-6 border-t-4 border-black bg-slate-200">
        <div className="bg-black p-4 border-2 border-slate-600 space-y-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
          <h4 className="text-green-400 font-pixel-header text-[10px] flex items-center gap-2">
            <Cpu size={14} /> SERVER_LOAD
          </h4>
          
          {/* Fake Progress Bar 1 */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-green-600 font-pixel-body">
              <span>CPU_01</span>
              <span>12%</span>
            </div>
            <div className="h-2 w-full bg-green-900/50">
              <div className="h-full w-[12%] bg-green-500"></div>
            </div>
          </div>

          {/* Fake Progress Bar 2 */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-green-600 font-pixel-body">
              <span>MEMORY</span>
              <span>64MB</span>
            </div>
            <div className="h-2 w-full bg-green-900/50">
              <div className="h-full w-[45%] bg-pink-500 animate-pulse"></div>
            </div>
          </div>

          <div className="pt-2 border-t border-green-900/50">
             <p className="text-[10px] text-green-700 font-pixel-body flex items-center gap-1">
               <ShieldAlert size={10} /> FIREWALL: ACTIVE
             </p>
          </div>
        </div>
      </div>
    </aside>
  );
}