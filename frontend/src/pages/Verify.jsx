import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { FiShield, FiRefreshCw, FiArrowRight, FiLock } from "react-icons/fi";

function Verify() {
  const [otpCode, setOtpCode] = useState("");
  const [userId, setUserId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedId = localStorage.getItem("pendingUserId");
    if (storedId) {
      setUserId(storedId);
    } else {
      toast.error("Security Session Expired. Please re-authenticate.");
    }
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!otpCode) {
      toast.error("Authentication code required");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, code: otpCode }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Invalid Protocol Code");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.removeItem("pendingUserId");

      toast.success("Identity Verified. Welcome to the Network.");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleResend() {
    if (!userId) return;
    setIsResending(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error("Failed to broadcast new code");
      toast.success("New code dispatched to your ledger");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsResending(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-flex p-4 rounded-3xl bg-white/[0.03] border border-white/10 mb-4 shadow-2xl">
            <FiShield className="text-emerald-500 text-3xl" />
          </div>
          <h2 className="text-4xl font-black text-white tracking-tighter uppercase leading-none">Security Gate</h2>
          <p className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.3em] mt-3">Enter the 6-digit authorization code</p>
        </div>

        {/* Verification Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/[0.02] backdrop-blur-3xl p-8 rounded-[3rem] border border-white/10 shadow-2xl"
        >
          <div className="space-y-6">
            <div className="relative group">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-emerald-500 transition-colors" />
              <input
                type="text"
                maxLength="6"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="0 0 0 0 0 0"
                className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-5 text-white placeholder:text-slate-800 outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 transition-all text-center text-2xl font-mono tracking-[0.5em]"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full group flex items-center justify-center gap-3 py-5 rounded-[2rem] font-bold uppercase tracking-[0.2em] text-xs transition-all duration-500 ${
                isLoading 
                ? "bg-slate-800 text-slate-600 cursor-not-allowed" 
                : "bg-white text-black hover:bg-emerald-500 hover:text-black hover:scale-[1.02]"
              }`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-slate-600 border-t-white rounded-full animate-spin" />
              ) : (
                <>Establish Identity <FiArrowRight className="group-hover:translate-x-2 transition-transform" /></>
              )}
            </button>
          </div>

          {/* Resend Logic */}
          <div className="mt-10 text-center border-t border-white/5 pt-8">
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-3">Signal not received?</p>
            <button
              type="button"
              onClick={handleResend}
              disabled={isResending}
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-all ${
                isResending ? "text-slate-700 cursor-not-allowed" : "text-white hover:text-emerald-400"
              }`}
            >
              <FiRefreshCw className={isResending ? "animate-spin" : ""} />
              {isResending ? "Requesting Signal..." : "Resend Protocol"}
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-[10px] font-mono text-slate-700 uppercase tracking-widest">
          Auth-Layer V2 // UrbanEase Collective
        </p>
      </div>
    </div>
  );
}

export default Verify;