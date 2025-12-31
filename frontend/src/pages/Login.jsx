import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiMail, FiLock, FiShield, FiArrowRight } from "react-icons/fi";
import toast from "react-hot-toast";
import { saveUser } from "../utils/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.token && data.user) {
        saveUser(data.token, data.user);
        toast.success("Identity Verified");
        navigate("/");
      } else if (data.userId) {
        localStorage.setItem("pendingUserId", data.userId);
        toast.error("Verification Required");
        navigate("/verify");
      } else {
        toast.error(data.message || "Access Denied");
      }
    } catch {
      toast.error("Connection Failed");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] flex justify-center items-center px-4 relative overflow-hidden">
      
      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full" />
      
      {/* Subtle Scanline Effect Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%]" />

      <div className="relative z-20 w-full max-w-md">
        
        {/* Branding/Header */}
        <div className="text-center mb-8">
           <div className="inline-flex p-4 rounded-3xl bg-white/[0.03] border border-white/10 mb-4 shadow-2xl">
              <FiShield className="text-emerald-500 text-3xl animate-pulse" />
           </div>
           <h2 className="text-3xl font-black tracking-tighter text-white">SYSTEM ACCESS</h2>
           <p className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.3em] mt-2">Authentication Required</p>
        </div>

        {/* The Glass Form */}
        <form
          onSubmit={handleLogin}
          className="bg-white/[0.03] backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl space-y-5"
        >
          {/* Email Input */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-slate-400 ml-1 font-bold">Credential: Email</label>
            <div className="relative group">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors" />
              <input
                type="email"
                required
                value={email}
                placeholder="identity@urbanease.com"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-700 outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 transition-all"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Credential: Key</label>
              <Link to="/forgot-password" size={10} className="text-[10px] text-emerald-500/60 hover:text-emerald-500 uppercase tracking-tighter transition-colors">
                Lost Access?
              </Link>
            </div>
            <div className="relative group">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors" />
              <input
                type="password"
                required
                value={password}
                placeholder="••••••••"
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-700 outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 transition-all"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full group relative flex items-center justify-center gap-2 py-4 rounded-2xl font-bold transition-all duration-300 overflow-hidden ${
              isLoading 
              ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
              : "bg-white text-black hover:bg-emerald-500 hover:scale-[1.02] active:scale-[0.98]"
            }`}
          >
            <span className="relative z-10">{isLoading ? "Verifying..." : "Authorize Access"}</span>
            {!isLoading && <FiArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" />}
          </button>

          {/* Registration Link */}
          <p className="text-center text-xs text-slate-500 pt-4 border-t border-white/5">
            New operative?{" "}
            <Link to="/register" className="text-white hover:text-emerald-400 font-bold transition-colors">
              Request Credentials
            </Link>
          </p>
        </form>

        {/* System Footer Info */}
        <div className="mt-8 flex justify-center gap-6 text-[10px] font-mono text-slate-700 uppercase tracking-widest">
           <span>Encrypted: AES-256</span>
           <span>Status: Secure</span>
        </div>
      </div>
    </div>
  );
}

export default Login;