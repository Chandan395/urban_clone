import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { FiUser, FiMail, FiPhone, FiLock, FiUserPlus, FiArrowRight } from "react-icons/fi";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setLoading(true);

    const body = { name, email, mobile, password, role };

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (data.userId) {
        localStorage.setItem("pendingUserId", data.userId);
        toast.success("Identity established. Awaiting verification.");
        navigate("/verify");
      } else {
        toast.error(data.message || "Protocol mismatch. Try again.");
      }
    } catch (err) {
      toast.error(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center py-12 px-4 relative overflow-hidden">
      
      {/* --- BACKGROUND AMBIANCE --- */}
      <div className="absolute top-0 left-0 w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[30%] h-[30%] bg-blue-600/10 blur-[120px] rounded-full" />

      <div className="relative z-10 w-full max-w-xl">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-flex p-4 rounded-3xl bg-white/[0.03] border border-white/10 mb-4">
            <FiUserPlus className="text-emerald-500 text-3xl" />
          </div>
          <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Join the Collective</h2>
          <p className="text-slate-500 font-mono text-[10px] tracking-[0.3em] uppercase mt-2">
            Establish your UrbanEase profile
          </p>
        </div>

        {/* The Registration Form */}
        <form
          onSubmit={submit}
          className="bg-white/[0.02] backdrop-blur-3xl p-8 md:p-12 rounded-[3rem] border border-white/10 shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1 font-bold">Full Name</label>
              <div className="relative group">
                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-800 outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1 font-bold">Email Address</label>
              <div className="relative group">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@system.com"
                  className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-800 outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 transition-all"
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1 font-bold">Mobile Number</label>
              <div className="relative group">
                <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 00000 00000"
                  className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-800 outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1 font-bold">Password</label>
              <div className="relative group">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-800 outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 transition-all"
                />
              </div>
            </div>

            {/* Role Selection */}
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1 font-bold">Primary Designation</label>
              <div className="grid grid-cols-2 gap-4">
                {['user', 'provider'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] border transition-all ${
                      role === r 
                      ? "bg-emerald-500 border-emerald-500 text-black shadow-[0_0_20px_rgba(16,185,129,0.2)]" 
                      : "bg-black/40 border-white/5 text-slate-500 hover:border-white/10"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full group mt-10 flex items-center justify-center gap-3 py-5 rounded-[2rem] font-bold uppercase tracking-[0.2em] text-xs transition-all duration-500 ${
              loading 
              ? "bg-slate-800 text-slate-600 cursor-not-allowed" 
              : "bg-white text-black hover:bg-emerald-500 hover:text-black hover:scale-[1.02]"
            }`}
          >
            {loading ? "Establishing Protocol..." : "Complete Registration"}
            {!loading && <FiArrowRight className="group-hover:translate-x-2 transition-transform" />}
          </button>

          <p className="text-center text-slate-500 text-xs mt-8">
            Existing member?{" "}
            <Link to="/login" className="text-white font-bold hover:text-emerald-400 transition-colors underline-offset-4 underline">
              Authorize Here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;