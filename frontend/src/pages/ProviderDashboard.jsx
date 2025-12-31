import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getToken, getUser } from "../utils/auth";
import { 
  Plus, 
  Settings, 
  Trash2, 
  ExternalLink, 
  Briefcase, 
  TrendingUp, 
  Layers,
  ArrowRight
} from "lucide-react";

const ProviderDashboard = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadServices() {
      setLoading(true);
      try {
        const token = getToken();
        const user = getUser();

        if (!token || !user || user.role !== "provider") {
          toast.error("Authentication required");
          navigate("/login");
          return;
        }

        const headers = {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        };

        const [allRes, providerRes] = await Promise.all([
          fetch("http://localhost:5000/api/services", { headers }),
          fetch("http://localhost:5000/api/provider/me", { headers }),
        ]);

        const allData = await allRes.json();
        const provider = await providerRes.json();

        if (!allRes.ok || !providerRes.ok) throw new Error("Synchronization failure");

        const myServices = Array.isArray(allData)
          ? allData.filter(
              (s) => String(s.provider?._id || s.provider) === String(provider._id || provider)
            )
          : [];

        setServices(myServices);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadServices();
  }, [navigate]);

  async function handleDelete(id) {
    if (!window.confirm("Permanent deletion protocol. Proceed?")) return;
    setDeletingId(id);
    try {
      const token = getToken();
      const res = await fetch(`http://localhost:5000/api/services/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Deletion failed");
      toast.success("Asset removed from ledger");
      setServices((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-2 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mb-4" />
        <p className="text-slate-500 font-mono text-[10px] tracking-[0.3em] uppercase">Loading Command Center...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 py-16 px-6 relative overflow-hidden">
      {/* Background Aura */}
      <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-emerald-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Briefcase className="text-emerald-500" size={24} />
              <h1 className="text-4xl font-black text-white tracking-tighter uppercase">Asset Management</h1>
            </div>
            <p className="text-slate-500 font-mono text-[10px] tracking-[0.3em] uppercase">Control panel for your active service offerings</p>
          </div>
          
          <Link
            to="/provider/add-service"
            className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-[2rem] font-bold text-xs uppercase tracking-widest hover:bg-emerald-500 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <Plus size={18} />
            <span>Deploy New Service</span>
          </Link>
        </div>

        {/* Stats Summary Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard icon={<Layers size={20}/>} label="Total Assets" value={services.length} color="blue" />
          <StatCard icon={<TrendingUp size={20}/>} label="Ledger Status" value="Online" color="emerald" />
          <StatCard icon={<Settings size={20}/>} label="Security Layer" value="V2.5" color="slate" />
        </div>

        {services.length === 0 ? (
          <div className="bg-white/[0.02] border border-dashed border-white/10 rounded-[3rem] p-24 text-center">
            <p className="text-slate-600 font-mono text-sm uppercase tracking-widest">No active deployments found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <div
                key={s._id}
                className="group relative bg-white/[0.02] border border-white/5 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:bg-white/[0.04] hover:border-white/20 hover:-translate-y-2"
              >
                {/* Image Overlay */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={s.image || "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800"}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-black/60 backdrop-blur-md border border-white/10 text-white px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest">
                      {s.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 pt-2">
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                    {s.title}
                  </h2>
                  <div className="flex items-center gap-2 mb-6">
                    <span className="text-slate-500 text-[10px] font-mono uppercase tracking-widest">Pricing:</span>
                    <span className="text-white font-black">₹{s.price}</span>
                  </div>

                  <div className="flex gap-4 pt-6 border-t border-white/5">
                    <Link
                      to={`/provider/edit-service/${s._id}`}
                      className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all"
                    >
                      <ExternalLink size={14} />
                      Configure
                    </Link>

                    <button
                      onClick={() => handleDelete(s._id)}
                      disabled={deletingId === s._id}
                      className="p-3 rounded-2xl border border-red-500/10 bg-red-500/5 text-red-500 hover:bg-red-500 hover:text-white transition-all disabled:opacity-20"
                    >
                      <Trash2 size={18} />
                    </button>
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

/* --- Stat Card Sub-component --- */
function StatCard({ icon, label, value, color }) {
  const colors = {
    blue: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    emerald: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    slate: "text-slate-500 bg-white/5 border-white/10"
  };

  return (
    <div className="bg-white/[0.02] border border-white/5 p-6 rounded-[2rem] flex items-center gap-5">
      <div className={`p-4 rounded-2xl border ${colors[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500">{label}</p>
        <p className="text-2xl font-black text-white uppercase">{value}</p>
      </div>
    </div>
  );
}

export default ProviderDashboard;