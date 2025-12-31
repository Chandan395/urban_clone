import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUser } from "../utils/auth";
import { 
  Compass, 
  Zap, 
  Layers, 
  User, 
  ShieldCheck, 
  ArrowRight,
  Command
} from "lucide-react";

const Home = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  const isUser = user?.role === "user";
  const isProvider = user?.role === "provider";
  const isAdmin = user?.role === "admin";

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 overflow-hidden relative">
      
      {/* --- THE UNIQUE VISUAL (No Photo) --- */}
      {/* Generative "Aura" Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-emerald-600/10 blur-[160px] rounded-full animate-[pulse_8s_infinite]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[160px] rounded-full animate-[pulse_10s_infinite]" />
        {/* Subtle Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")` }} />
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-12 flex flex-col items-center text-center">
        
        {/* Floating Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-bounce">
          <Zap size={14} className="text-emerald-400 fill-emerald-400" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">The New Standard of Service</span>
        </div>

        {/* Minimalist Typography */}
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6">
          URBAN<span className="text-emerald-500">EASE</span>
        </h1>
        
        <p className="max-w-xl text-lg md:text-xl text-slate-400 font-light leading-relaxed mb-12">
          An invisible infrastructure for your daily life. <br />
          <span className="text-slate-200">Connect with elite professionals in a click.</span>
        </p>

        {/* --- DYNAMIC GLASS INTERFACE --- */}
        <div className="w-full max-w-4xl bg-white/[0.03] border border-white/10 backdrop-blur-2xl rounded-[3rem] p-4 md:p-8 shadow-2xl">
          {!user ? (
            <div className="grid md:grid-cols-2 gap-4">
              {/* Visitor Option 1 */}
              <Link to="/services" className="group relative p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 hover:bg-emerald-500 transition-all duration-500 overflow-hidden">
                <div className="relative z-10 flex flex-col items-start text-left">
                  <div className="p-3 bg-emerald-500/20 rounded-xl group-hover:bg-white/20 transition-colors mb-4">
                    <Compass className="text-emerald-400 group-hover:text-white" />
                  </div>
                  <h3 className="text-2xl font-bold group-hover:text-white">I need a service</h3>
                  <p className="text-slate-400 group-hover:text-emerald-50 mt-2">Find cleaners, trainers, and specialists instantly.</p>
                </div>
                <ArrowRight className="absolute bottom-8 right-8 text-white/20 group-hover:text-white group-hover:translate-x-2 transition-all" size={40} />
              </Link>

              {/* Visitor Option 2 */}
              <Link to="/register" className="group relative p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 hover:bg-white transition-all duration-500 overflow-hidden text-left">
                <div className="relative z-10 flex flex-col items-start">
                  <div className="p-3 bg-white/10 rounded-xl group-hover:bg-black/10 transition-colors mb-4">
                    <Layers className="text-white group-hover:text-black" />
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-black">I offer a service</h3>
                  <p className="text-slate-400 group-hover:text-black/60 mt-2">Scale your business with our professional tools.</p>
                </div>
                <Command className="absolute bottom-8 right-8 text-white/10 group-hover:text-black/10 transition-all" size={40} />
              </Link>
            </div>
          ) : (
            /* Logged In Dashboard "Hub" */
            <div className="flex flex-col items-center py-6">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-400 to-blue-500 p-[2px] mb-6">
                <div className="w-full h-full bg-[#0a0a0a] rounded-3xl flex items-center justify-center">
                  <User size={32} className="text-white" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">System Access: {user.name}</h2>
              <div className="flex items-center gap-2 text-emerald-400 text-sm font-mono mb-10">
                <ShieldCheck size={16} /> Verified {user.role} account
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                {isUser && (
                  <>
                    <Link to="/services" className="px-8 py-3 bg-emerald-500 text-black font-bold rounded-xl hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20">Explore Market</Link>
                    <Link to="/bookings" className="px-8 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all">Activity History</Link>
                  </>
                )}
                {isProvider && (
                  <>
                    <Link to="/provider" className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20">Management Console</Link>
                    <Link to="/provider/add-service" className="px-8 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all">List New Capability</Link>
                  </>
                )}
                {isAdmin && (
                  <Link to="/admin" className="px-12 py-3 bg-red-500/20 border border-red-500/50 text-red-500 font-bold rounded-xl hover:bg-red-500 hover:text-white transition-all">Primary Admin Overide</Link>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Stats - Minimalist */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-12 opacity-40 hover:opacity-100 transition-opacity">
           <div>
             <div className="text-2xl font-bold text-white tracking-widest">24/7</div>
             <div className="text-[10px] uppercase tracking-[0.2em] mt-1">Availability</div>
           </div>
           <div>
             <div className="text-2xl font-bold text-white tracking-widest">100%</div>
             <div className="text-[10px] uppercase tracking-[0.2em] mt-1">Encrypted</div>
           </div>
           <div>
             <div className="text-2xl font-bold text-white tracking-widest">0.1s</div>
             <div className="text-[10px] uppercase tracking-[0.2em] mt-1">Matching</div>
           </div>
           <div>
             <div className="text-2xl font-bold text-white tracking-widest">Elite</div>
             <div className="text-[10px] uppercase tracking-[0.2em] mt-1">Providers</div>
           </div>
        </div>
      </main>
    </div>
  );
};

export default Home;