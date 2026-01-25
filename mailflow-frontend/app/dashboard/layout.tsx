"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  // Auth guard
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      router.push("/login");
    }
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col font-pixel-body text-slate-900 bg-white bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]">
      
      {/* 1. Top System Header */}
      <Navbar />
      
      <div className="flex flex-1 relative">
        {/* 2. Side Module Directory */}
        <Sidebar />
        
        {/* 3. Main Viewport */}
        {/* Removed bg-gray-50 so the graph paper background shows through */}
        <main className="flex-1 p-6 md:p-10 w-full max-w-[1600px] mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}