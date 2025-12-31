import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getToken } from "../utils/auth";
import { 
  Calendar, 
  MapPin, 
  User, 
  Activity, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ArrowUpRight
} from "lucide-react";

export default function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadBookings() {
      try {
        const token = getToken();
        if (!token) {
          toast.error("Authentication required");
          navigate("/login");
          return;
        }

        const res = await fetch("http://localhost:5000/api/bookings/me", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Sync failed");

        const sorted = Array.isArray(data)
          ? data.sort((a, b) => new Date(b.date) - new Date(a.date))
          : [];

        setBookings(sorted);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadBookings();
  }, [navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-2 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mb-4" />
        <p className="text-slate-500 font-mono text-[10px] tracking-widest uppercase">Retrieving Records...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 py-16 px-6 relative overflow-hidden">
      {/* Background Aura */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-600/5 blur-[120px] rounded-full" />

      <div className="max-w-4xl mx-auto relative z-10">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="text-emerald-500" size={24} />
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Activity Ledger</h2>
          </div>
          <p className="text-slate-500 font-mono text-[10px] tracking-[0.3em] uppercase">Historical Service Logs</p>
        </header>

        {bookings.length === 0 ? (
          <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-20 text-center">
            <Clock className="mx-auto text-slate-700 mb-4" size={48} />
            <p className="text-slate-500 font-medium">No service records detected in your history.</p>
          </div>
        ) : (
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/5 before:to-transparent">
            {bookings.map((b) => (
              <div key={b._id} className="relative group">
                {/* Timeline Dot */}
                <div className="absolute left-5 md:left-1/2 w-3 h-3 bg-slate-800 border-2 border-slate-600 rounded-full -translate-x-1.5 mt-6 group-hover:border-emerald-500 transition-colors z-20" />
                
                <div className={`flex flex-col md:flex-row items-center ${bookings.indexOf(b) % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="w-full md:w-1/2 md:px-12">
                    <div className="bg-white/[0.03] border border-white/10 backdrop-blur-xl rounded-[2rem] p-6 hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300">
                      
                      {/* Header: Service & Status */}
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Designation</p>
                          <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                            {b.service?.title || "Unknown Service"}
                          </h3>
                        </div>
                        <StatusBadge status={b.status} />
                      </div>

                      {/* Info Grid */}
                      <div className="grid grid-cols-1 gap-4">
                        <div className="flex items-center gap-3 text-sm">
                          <div className="p-2 bg-white/5 rounded-lg text-slate-400">
                            <Calendar size={16} />
                          </div>
                          <span className="text-slate-300">
                            {b.date ? new Date(b.date).toLocaleDateString(undefined, { dateStyle: 'medium' }) : "Date Unknown"}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-sm">
                          <div className="p-2 bg-white/5 rounded-lg text-slate-400">
                            <User size={16} />
                          </div>
                          <span className="text-slate-300">
                            {b.service?.provider?.user?.name || "Independent Pro"}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-sm">
                          <div className="p-2 bg-white/5 rounded-lg text-slate-400">
                            <MapPin size={16} />
                          </div>
                          <span className="text-slate-400 truncate max-w-[200px]">
                            {b.address || "Digital Delivery"}
                          </span>
                        </div>
                      </div>

                      <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center">
                        <span className="text-[10px] font-mono text-slate-600 uppercase">Token: {b._id.slice(-6)}</span>
                        <button className="text-emerald-500 hover:text-emerald-400 p-2">
                           <ArrowUpRight size={18} />
                        </button>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* --- Status Badge Component --- */
function StatusBadge({ status }) {
  const configs = {
    pending: { color: "text-yellow-500", bg: "bg-yellow-500/10", border: "border-yellow-500/20", icon: <Clock size={12}/> },
    accepted: { color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20", icon: <Activity size={12}/> },
    completed: { color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20", icon: <CheckCircle2 size={12}/> },
    cancelled: { color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20", icon: <AlertCircle size={12}/> },
  };

  const config = configs[status] || configs.pending;

  return (
    <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${config.bg} ${config.color} ${config.border} text-[10px] font-bold uppercase tracking-tighter`}>
      {config.icon}
      {status}
    </div>
  );
}