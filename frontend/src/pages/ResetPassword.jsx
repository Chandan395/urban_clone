import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { FiMail, FiLock, FiShield, FiChevronLeft, FiRefreshCcw } from "react-icons/fi";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Auto-fill email if it exists in local storage from the previous step
  useEffect(() => {
    const savedEmail = localStorage.getItem("resetEmail");
    if (savedEmail) setEmail(savedEmail);
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (!email || !code || !password) {
      toast.error("All parameters required for override");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          code,
          newPassword: password,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Override sequence failed");

      toast.success("Security credentials updated successfully");
      localStorage.removeItem("resetEmail"); // Cleanup
      navigate("/login");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full" />

      <div className="relative z-10 w-full max-w-md">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex p-4 rounded-3xl bg-white/[0.03] border border-white/10 mb-4 shadow-2xl">
            <FiShield className="text-blue-500 text-3xl" />
          </div>
          <h2 className="text-4xl font-black tracking-tighter text-white uppercase leading-none">New Identity</h2>
          <p className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.3em] mt-3">Override existing credentials</p>
        </div>

        {/* Override Form */}
        <form
          onSubmit={submit}
          className="bg-white/[0.02] backdrop-blur-3xl p-8 rounded-[3rem] border border-white/10 shadow-2xl space-y-6"
        >
          {/* Email Field */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1 font-bold">Node Identity</label>
            <div className="relative group">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="operator@system.com"
                className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-800 outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all"
              />
            </div>
          </div>

          {/* Reset Code Field */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1 font-bold">Authorization Code</label>
            <div className="relative group">
              <FiRefreshCcw className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter 6-digit code"
                className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-800 outline-none focus:border-blue-500/50 transition-all font-mono tracking-widest"
              />
            </div>
          </div>

          {/* New Password Field */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1 font-bold">Secure Passphrase</label>
            <div className="relative group">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-800 outline-none focus:border-blue-500/50 transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full group relative flex items-center justify-center gap-3 py-5 rounded-[2rem] font-bold uppercase tracking-[0.2em] text-xs transition-all duration-500 ${
              isLoading 
              ? "bg-slate-800 text-slate-600 cursor-not-allowed" 
              : "bg-white text-black hover:bg-blue-600 hover:text-white hover:scale-[1.02]"
            }`}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-slate-600 border-t-white rounded-full animate-spin" />
            ) : (
              "Apply New Credentials"
            )}
          </button>

          <div className="pt-4 text-center">
            <Link 
              to="/forgot-password" 
              className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-white transition-colors uppercase tracking-widest"
            >
              <FiChevronLeft />
              <span>Request New Code</span>
            </Link>
          </div>
        </form>

        <p className="mt-8 text-center text-[10px] font-mono text-slate-700 uppercase tracking-widest">
          UrbanEase Protocol // Password Override System
        </p>
      </div>
    </div>
  );
}