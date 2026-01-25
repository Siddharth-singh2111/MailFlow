"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/services/auth"; // 👈 Imports the fix
import Link from "next/link";
import { Lock, Mail, Terminal } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // This calls the fixed API URL in your service
      await loginUser(form.email, form.password);
      router.push("/dashboard"); // Or wherever you want to go after login
    } catch (err: any) {
      // Displays the specific error message from the backend (e.g., "Invalid credentials")
      setError(err.response?.data?.message || "LOGIN_FAILED: Connection refused");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center p-4 font-pixel-body">
      <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 max-w-md w-full relative">
        {/* Header Bar */}
        <div className="absolute top-0 left-0 w-full h-4 bg-blue-500 border-b-4 border-black"></div>
        
        <div className="mb-8 text-center mt-4">
          <h1 className="font-pixel-header text-3xl mb-2 flex justify-center items-center gap-2">
            <Lock size={28} /> AUTH_GATE
          </h1>
          <p className="text-slate-500 text-sm">Enter credentials to access mainframe.</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-100 border-l-4 border-red-500 text-red-700 p-3 text-sm flex items-center gap-2">
            <Terminal size={16} /> 
            <span>ERROR: {error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="font-pixel-header text-xs flex items-center gap-2 text-slate-600">
              <Mail size={14} /> USER_ID (EMAIL)
            </label>
            <input
              type="email"
              required
              className="w-full bg-slate-50 border-4 border-black p-3 font-pixel-body outline-none focus:bg-yellow-50 focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="font-pixel-header text-xs flex items-center gap-2 text-slate-600">
              <Lock size={14} /> PASSCODE
            </label>
            <input
              type="password"
              required
              className="w-full bg-slate-50 border-4 border-black p-3 font-pixel-body outline-none focus:bg-yellow-50 focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white font-pixel-header py-4 hover:bg-slate-800 transition-colors disabled:opacity-50"
          >
            {loading ? "AUTHENTICATING..." : "ESTABLISH_CONNECTION >"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          NO CLEARANCE? <Link href="/register" className="text-blue-600 underline hover:text-blue-800">REQUEST ACCESS</Link>
        </div>
      </div>
    </div>
  );
}