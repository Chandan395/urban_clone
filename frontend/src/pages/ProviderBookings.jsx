import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { 
  CheckCircle2, 
  XCircle, 
  PlayCircle, 
  Clock, 
  MapPin, 
  User, 
  Briefcase,
  Terminal
} from "lucide-react";

const ProviderBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    async function loadBookings() {
      try {
        const auth = JSON.parse(localStorage.getItem("user"));
        if (!auth || auth.role !== "provider") {
          toast.error("Security Clearance Insufficient");
          return;
        }

        const res = await fetch("http://localhost:5000/api/bookings/provider", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${auth.token}`,
          },
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to sync bookings");

        setBookings(data.sort((a, b) => new Date(b.date) - new Date(a.date)));
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadBookings();
  }, []);

  async function updateStatus(id, newStatus) {
    const auth = JSON.parse(localStorage.getItem("user"));
    setUpdatingId(id);

    try {
      const res = await fetch(`http://localhost:5000/api/bookings/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error("Status update protocol failed");

      toast.success(`Protocol: ${newStatus.replace("_", " ").toUpperCase()}`);
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: newStatus } : b))
      );
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUpdatingId(null);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col justify-center items-center">
        <div className="w-12 h-12 border-4 border-emerald-500/10 border-t-emerald-500 rounded-full animate-spin mb-4" />
        <p className="text-emerald-500 font-mono text-[10px] tracking-[0.3em] uppercase">Syncing Operations...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 px-6 py-16 relative overflow-hidden">
      {/* Dynamic Aura Background */}
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-emerald-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Terminal className="text-emerald-500" size={24} />
              <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Operations Command</h2>
            </div>
            <p className="text-slate-500 font-mono text-[10px] tracking-[0.3em] uppercase">Incoming Service Requests & Active Missions</p>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-2 flex items-center gap-4">
            <div className="text-right">
              <p className="text-[8px] text-slate-500 uppercase font-bold tracking-widest">Active Tasks</p>
              <p className="text-xl font-black text-white">{bookings.filter(b => b.status === 'in_progress').length}</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-right">
              <p className="text-[8px] text-slate-500 uppercase font-bold tracking-widest">Pending</p>
              <p className="text-xl font-black text-blue-500">{bookings.filter(b => b.status === 'scheduled').length}</p>
            </div>
          </div>
        </header>

        {bookings.length === 0 ? (
          <div className="bg-white/[0.02] border border-white/5 rounded-[3rem] p-20 text-center">
            <p className="text-slate-600 font-mono uppercase tracking-widest text-sm">No operational data detected.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {bookings.map((b) => (
              <div
                key={b._id}
                className="group relative bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 transition-all duration-500 hover:bg-white/[0.04] hover:border-white/20 hover:translate-y-[-4px]"
              >
                <div className="flex flex-col lg:flex-row justify-between gap-8">
                  {/* Left Side: Service Details */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white/5 rounded-2xl group-hover:text-emerald-400 transition-colors">
                        <Briefcase size={20} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white tracking-tight">{b.service?.title || "Classified Service"}</h3>
                        <div className="flex items-center gap-2 text-slate-500">
                          <User size={12} />
                          <span className="text-xs font-medium">{b.user?.name || "Anonymous Client"}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-3 text-sm">
                        <Clock size={14} className="text-slate-500" />
                        <span className="text-slate-300 font-mono">{new Date(b.date).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin size={14} className="text-slate-500" />
                        <span className="text-slate-400 truncate">{b.address || "Location Encrypted"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Status & Controls */}
                  <div className="flex flex-col justify-between items-end gap-6 min-w-[200px]">
                    <StatusBadge status={b.status} />

                    <div className="flex gap-2 w-full lg:w-auto">
                      {b.status === "scheduled" && (
                        <>
                          <ActionButton 
                            icon={<PlayCircle size={16} />} 
                            label="Accept" 
                            color="emerald" 
                            loading={updatingId === b._id}
                            onClick={() => updateStatus(b._id, "in_progress")} 
                          />
                          <ActionButton 
                            icon={<XCircle size={16} />} 
                            label="Decline" 
                            color="red" 
                            onClick={() => updateStatus(b._id, "cancelled")} 
                          />
                        </>
                      )}

                      {b.status === "in_progress" && (
                        <>
                          <ActionButton 
                            icon={<CheckCircle2 size={16} />} 
                            label="Complete" 
                            color="blue" 
                            loading={updatingId === b._id}
                            onClick={() => updateStatus(b._id, "completed")} 
                          />
                          <ActionButton 
                            icon={<XCircle size={16} />} 
                            label="Abort" 
                            color="red" 
                            onClick={() => updateStatus(b._id, "cancelled")} 
                          />
                        </>
                      )}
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
};

/* --- SHARED SUB-COMPONENTS --- */

function StatusBadge({ status }) {
  const styles = {
    scheduled: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    in_progress: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    completed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    cancelled: "bg-red-500/10 text-red-400 border-red-500/20"
  };

  return (
    <div className={`px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest ${styles[status] || styles.scheduled}`}>
      {status.replace("_", " ")}
    </div>
  );
}

function ActionButton({ icon, label, color, onClick, loading }) {
  const themes = {
    emerald: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500 hover:text-black",
    red: "bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500 hover:text-white",
    blue: "bg-blue-500/10 text-blue-500 border-blue-500/20 hover:bg-blue-500 hover:text-white"
  };

  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border font-bold text-xs uppercase tracking-tighter transition-all duration-300 ${themes[color]}`}
    >
      {loading ? <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : icon}
      {loading ? "Sync..." : label}
    </button>
  );
}

export default ProviderBookings;