"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "@/services/auth"; // 👈 Imports the fix
import Link from "next/link";
import { UserPlus, Mail, Lock, Terminal } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await registerUser(form.email, form.password);
      // Automatically redirect to login after success
      router.push("/login");
    } catch (err: any) {
      setError(err.response?.data?.message || "REGISTRATION_FAILED");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center p-4 font-pixel-body">
      <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 max-w-md w-full relative">
        <div className="absolute top-0 left-0 w-full h-4 bg-green-500 border-b-4 border-black"></div>
        
        <div className="mb-8 text-center mt-4">
          <h1 className="font-pixel-header text-3xl mb-2 flex justify-center items-center gap-2">
            <UserPlus size={28} /> NEW_USER_REG
          </h1>
          <p className="text-slate-500 text-sm">Create a new operative profile.</p>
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
              <Mail size={14} /> ASSIGN_EMAIL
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
              <Lock size={14} /> SET_PASSCODE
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
            {loading ? "PROCESSING..." : "REGISTER_PROFILE >"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          ALREADY REGISTERED? <Link href="/login" className="text-blue-600 underline hover:text-blue-800">LOGIN HERE</Link>
        </div>
      </div>
    </div>
  );
}