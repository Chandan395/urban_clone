import React from "react";
import { getUser, logout } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import { 
  LogOut, 
  User, 
  Mail, 
  Smartphone, 
  ShieldCheck, 
  Settings, 
  QrCode 
} from "lucide-react";

const Profile = () => {
  const user = getUser();
  const navigate = useNavigate();

  if (!user) {
    navigate("/login");
    return null;
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 flex justify-center items-center px-4 relative overflow-hidden">
      
      {/* Background Aura (Consistency with Home) */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-600/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/5 blur-[120px] rounded-full" />

      <div className="relative w-full max-w-lg">
        
        {/* Top Decorative Label */}
        <div className="flex justify-between items-end mb-4 px-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-slate-500">System Identity</span>
          </div>
          <span className="text-[10px] font-mono text-slate-600">UID: {user.id || '882-991-00'}</span>
        </div>

        {/* Main Glass Card */}
        <div className="bg-white/[0.03] border border-white/10 backdrop-blur-2xl rounded-[2.5rem] overflow-hidden shadow-2xl">
          
          {/* Header/Avatar Section */}
          <div className="bg-white/5 p-8 flex flex-col items-center border-b border-white/5 relative">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-500 to-blue-500 p-1">
                <div className="w-full h-full bg-[#0a0a0a] rounded-full flex items-center justify-center overflow-hidden">
                   {/* Generate a unique Initials Avatar */}
                   <span className="text-3xl font-light text-white tracking-tighter">
                     {user.name.split(" ").map(n => n[0]).join("")}
                   </span>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 bg-emerald-500 p-1.5 rounded-full border-4 border-[#0a0a0a]">
                <ShieldCheck size={14} className="text-black" />
              </div>
            </div>
            
            <h2 className="mt-4 text-2xl font-bold text-white tracking-tight">{user.name}</h2>
            <div className="mt-1 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-widest">
              {user.role} Status
            </div>
          </div>

          {/* Details Section */}
          <div className="p-8 space-y-6">
            <div className="grid grid-cols-1 gap-6">
              
              {/* Email Detail */}
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-white/5 rounded-2xl text-slate-400 group-hover:text-white group-hover:bg-white/10 transition-all">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Primary Email</p>
                  <p className="text-slate-200 font-medium">{user.email}</p>
                </div>
              </div>

              {/* Mobile Detail */}
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-white/5 rounded-2xl text-slate-400 group-hover:text-white group-hover:bg-white/10 transition-all">
                  <Smartphone size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Mobile Link</p>
                  <p className="text-slate-200 font-medium">{user.mobile || 'Not linked'}</p>
                </div>
              </div>

            </div>

            {/* Bottom Utility Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <button className="flex items-center justify-center gap-2 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all text-sm font-medium">
                <Settings size={18} /> Settings
              </button>
              <button className="flex items-center justify-center gap-2 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all text-sm font-medium">
                <QrCode size={18} /> Access ID
              </button>
            </div>
          </div>

          {/* Logout Action */}
          <button
            onClick={handleLogout}
            className="w-full group flex items-center justify-center gap-2 py-6 bg-red-500/10 hover:bg-red-500 transition-all duration-300 text-red-500 hover:text-white font-bold uppercase tracking-[0.2em] text-xs border-t border-white/5"
          >
            <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" />
            Terminate Session
          </button>
        </div>

        {/* Support Link */}
        <p className="mt-8 text-center text-slate-600 text-xs font-mono">
          Need help? <span className="text-emerald-500/60 cursor-pointer hover:text-emerald-500">Contact Support Core</span>
        </p>
      </div>
    </div>
  );
}

export default Profile;