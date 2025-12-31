import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiMail, FiKey, FiChevronLeft, FiSend } from "react-icons/fi";
import toast from "react-hot-toast";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    if (!email) {
      toast.error("Identification required");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Recovery sequence initiated. Check your inbox.");
        localStorage.setItem("resetEmail", email);
        navigate("/reset-password");
      } else {
        toast.error(data.message || "Protocol failed");
      }
    } catch (err) {
      toast.error("Connection disruption");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 relative overflow-hidden">
      
      {/* --- BACKGROUND AMBIANCE --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-600/10 blur-[100px] rounded-full" />
      
      <div className="relative z-10 w-full max-w-md">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex p-4 rounded-3xl bg-white/[0.03] border border-white/10 mb-4">
            <FiKey className="text-blue-500 text-3xl animate-pulse" />
          </div>
          <h2 className="text-3xl font-black tracking-tighter text-white uppercase">Access Recovery</h2>
          <p className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.3em] mt-2">Identify your node</p>
        </div>

        {/* The Recovery Form */}
        <form
          onSubmit={submit}
          className="bg-white/[0.03] backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl space-y-6"
        >
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-slate-400 ml-1 font-bold">Registration Email</label>
            <div className="relative group">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="email"
                required
                value={email}
                placeholder="operator@urbanease.com"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-700 outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all"
              />
            </div>
            <p className="text-[9px] text-slate-600 font-mono italic mt-2 px-1">
              * A recovery bypass code will be dispatched to this address.
            </p>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full group relative flex items-center justify-center gap-3 py-4 rounded-2xl font-bold transition-all duration-300 overflow-hidden ${
              isLoading 
              ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
              : "bg-white text-black hover:bg-blue-500 hover:text-white hover:scale-[1.02] active:scale-[0.98]"
            }`}
          >
            <FiSend className={isLoading ? "animate-ping" : "group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform"} />
            <span className="uppercase tracking-widest text-xs">
              {isLoading ? "Transmitting..." : "Send Reset Code"}
            </span>
          </button>

          <div className="pt-4 border-t border-white/5 text-center">
            <Link 
              to="/login" 
              className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-white transition-colors"
            >
              <FiChevronLeft />
              <span>Back to Authentication</span>
            </Link>
          </div>
        </form>

        {/* System Footer */}
        <div className="mt-8 text-center">
          <p className="text-[10px] font-mono text-slate-800 uppercase tracking-widest leading-relaxed">
            Security Layer: Urbanease-Auth-v2.5<br/>
            Secure Encryption Active
          </p>
        </div>
      </div>
    </div>
  );
}