"use client";

import Link from "next/link";
import { Mail, Zap, Terminal, Ghost, ArrowRight, MousePointer2 } from "lucide-react";

export default function HomePage() {
  return (
    // GRAPH PAPER BACKGROUND
    <div className="min-h-screen bg-white bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] text-slate-900 font-pixel-body selection:bg-pink-400 selection:text-white">
      
      {/* --- Retro Navbar --- */}
      <nav className="fixed top-0 w-full z-50 border-b-4 border-black bg-white/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-pink-500 border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-[2px] group-hover:translate-y-[2px] group-hover:shadow-none transition-all">
              <Mail className="text-white w-6 h-6" />
            </div>
            <span className="font-pixel-header text-xl tracking-tighter mt-1">MAILFLOW.EXE</span>
          </div>
          
          <div className="flex items-center gap-6">
            <Link 
              href="/login" 
              className="hidden md:block font-pixel-header text-xs hover:text-pink-600 hover:underline decoration-4 underline-offset-4"
            >
              [ LOGIN ]
            </Link>
            <Link 
              href="/register" 
              className="font-pixel-header text-xs bg-green-400 border-4 border-black px-6 py-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] transition-all flex items-center gap-2"
            >
              START_GAME <MousePointer2 size={16} />
            </Link>
          </div>
        </div>
      </nav>

      {/* --- 8-Bit Hero Section --- */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        
        {/* Decorative Pixel Clouds (CSS Shapes) */}
        <div className="absolute top-32 left-10 w-24 h-12 bg-slate-100 border-4 border-slate-300 hidden md:block" />
        <div className="absolute top-48 right-20 w-32 h-16 bg-pink-100 border-4 border-pink-200 hidden md:block" />

        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          
          {/* Badge */}
          <div className="inline-block bg-yellow-300 border-4 border-black px-4 py-2 transform -rotate-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <p className="font-pixel-header text-xs text-black uppercase">
              ★ v1.0 Released // Ready to deploy
            </p>
          </div>

          <h1 className="font-pixel-header text-4xl md:text-6xl leading-tight text-black mt-6">
            EMAIL MARKETING <br />
            <span className="text-pink-500 bg-black px-4 py-1 text-3xl md:text-5xl inline-block transform -rotate-1 mt-2">
              FOR NERDS & PROS
            </span>
          </h1>
          
          <p className="font-pixel-body text-2xl md:text-3xl text-slate-600 max-w-2xl mx-auto leading-relaxed bg-white border-2 border-slate-200 p-4 shadow-sm">
            Stop sending boring emails. Track opens like a ninja, 
            automate follow-ups, and conquer the inbox dungeon.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <Link 
              href="/register" 
              className="w-full sm:w-auto font-pixel-header text-sm bg-pink-500 text-white border-4 border-black px-8 py-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[6px] hover:translate-y-[6px] transition-all uppercase"
            >
              Insert Coin to Start
            </Link>
            <Link 
              href="/login" 
              className="w-full sm:w-auto font-pixel-header text-sm bg-white text-black border-4 border-black px-8 py-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[6px] hover:translate-y-[6px] transition-all uppercase"
            >
              Demo Mode
            </Link>
          </div>
        </div>
      </section>

      {/* --- "Pixelated" Divider --- */}
      <div className="w-full h-12 bg-repeat-x" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 20 L20 0 L40 20 L20 40 Z' fill='%23000' fill-opacity='1'/%3E%3C/svg%3E")`,
        backgroundSize: '20px 20px'
      }}></div>

      {/* --- Geeky Features Grid --- */}
      <section className="py-24 bg-black text-white border-t-8 border-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-pixel-header text-2xl md:text-3xl text-green-400">
              {`> SYSTEM_MODULES_LOADED`}
            </h2>
            <p className="font-pixel-body text-2xl text-gray-400">Everything you need to hack growth.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <RetroCard 
              icon={<Zap className="w-8 h-8 text-black" />}
              color="bg-yellow-400"
              title="INSTANT_UPLOAD"
              description="Drag & drop your CSV files. We parse data faster than you can say 'sudo make me a sandwich'."
            />
            <RetroCard 
              icon={<Terminal className="w-8 h-8 text-white" />}
              color="bg-blue-600"
              title="LIVE_TRACKING"
              description="Spy on your opens in real-time. Our 1x1 pixel technology is stealthier than a rogue script."
            />
            <RetroCard 
              icon={<Ghost className="w-8 h-8 text-black" />}
              color="bg-pink-500"
              title="GHOST_PROTOCOL"
              description="Automated follow-ups for those who ghosted you. We'll ping them until they reply (or block us)."
            />
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-12 border-t-4 border-black bg-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black flex items-center justify-center border-2 border-gray-500">
               <span className="text-green-500 font-pixel-header text-xs">M</span>
            </div>
            <span className="font-pixel-header text-sm">MAILFLOW INC.</span>
          </div>
          <p className="font-pixel-body text-xl text-slate-500">
            © 2026 // ALL YOUR EMAILS ARE BELONG TO US.
          </p>
        </div>
      </footer>
    </div>
  );
}

function RetroCard({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: string }) {
  return (
    <div className="bg-white text-black p-6 border-4 border-white shadow-[8px_8px_0px_0px_#333] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_#333] transition-all relative overflow-hidden group">
      {/* Glitch Effect Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-black/10 group-hover:top-full transition-all duration-700"></div>

      <div className={`w-16 h-16 ${color} border-4 border-black flex items-center justify-center mb-6`}>
        {icon}
      </div>
      <h3 className="font-pixel-header text-lg mb-4">{title}</h3>
      <p className="font-pixel-body text-2xl leading-none text-slate-700">
        {description}
      </p>
    </div>
  );
}