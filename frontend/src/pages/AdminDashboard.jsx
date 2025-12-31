import React, { useEffect, useState } from "react";
import { 
  Users, 
  Briefcase, 
  ClipboardList, 
  Trash2, 
  ShieldAlert, 
  Activity, 
  ExternalLink,
  Search
} from "lucide-react";
import toast from "react-hot-toast";
import { getToken, getUser } from "../utils/auth";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [activeTab, setActiveTab] = useState("users");

  const navigate = useNavigate();

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const token = getToken();
        const user = getUser();

        if (!token || !user || user.role !== "admin") {
          toast.error("Unauthorized Access");
          navigate("/");
          return;
        }

        const headers = { Authorization: `Bearer ${token}` };
        const [u, s, b] = await Promise.all([
          fetch("http://localhost:5000/api/admin/users", { headers }),
          fetch("http://localhost:5000/api/admin/services", { headers }),
          fetch("http://localhost:5000/api/admin/bookings", { headers }),
        ]);

        const [usersData, servicesData, bookingsData] = await Promise.all([u.json(), s.json(), b.json()]);

        setUsers(usersData);
        setServices(servicesData);
        setBookings(bookingsData);
      } catch (err) {
        toast.error("System sync failed");
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [navigate]);

  async function handleDeleteService(id) {
    if (!window.confirm("Permanently delete this capability?")) return;
    setDeletingId(id);
    try {
      const token = getToken();
      const res = await fetch(`http://localhost:5000/api/admin/service/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Delete operation failed");
      setServices((prev) => prev.filter((s) => s._id !== id));
      toast.success("Capability Purged");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
        <p className="text-emerald-500 font-mono text-xs tracking-widest uppercase">Initializing Core...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 pb-20 relative overflow-hidden">
      {/* Background FX */}
      <div className="absolute top-0 right-0 w-[50%] h-[30%] bg-red-600/5 blur-[120px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 pt-12">
        {/* Header Area */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-red-500/10 rounded-lg">
                <ShieldAlert className="text-red-500" size={20} />
              </div>
              <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Admin Console</h1>
            </div>
            <p className="text-slate-500 font-mono text-[10px] tracking-[0.3em] uppercase">Level 4 Clearance Active</p>
          </div>
          
          {/* Quick Metrics */}
          <div className="flex gap-4 w-full md:w-auto">
            <Metric icon={<Activity size={14}/>} label="System Status" value="Optimal" color="text-emerald-400" />
            <Metric icon={<Search size={14}/>} label="Last Sync" value="Just Now" color="text-blue-400" />
          </div>
        </header>

        {/* Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <SummaryCard 
            icon={<Users className="text-blue-400" />} 
            title="Registered Nodes" 
            value={users.length} 
            subtitle="User accounts" 
          />
          <SummaryCard 
            icon={<Briefcase className="text-emerald-400" />} 
            title="Active Capabilities" 
            value={services.length} 
            subtitle="Market services" 
          />
          <SummaryCard 
            icon={<ClipboardList className="text-purple-400" />} 
            title="Total Protocols" 
            value={bookings.length} 
            subtitle="Active bookings" 
          />
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/5 mb-8 gap-8">
          {["users", "services", "bookings"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-xs font-bold uppercase tracking-widest transition-all relative ${
                activeTab === tab ? "text-white" : "text-slate-600 hover:text-slate-400"
              }`}
            >
              {tab}
              {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />}
            </button>
          ))}
        </div>

        {/* Data Table Container */}
        <div className="bg-white/[0.02] border border-white/5 rounded-[2rem] overflow-hidden backdrop-blur-xl">
          {activeTab === "users" && (
            <Table headers={["Identifier", "Access Email", "Authorization Level"]}>
              {users.map((u) => (
                <tr key={u._id} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="p-4 font-bold text-white">{u.name}</td>
                  <td className="p-4 text-slate-400 font-mono text-xs">{u.email}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${
                      u.role === "admin" ? "bg-red-500/10 text-red-500 border border-red-500/20" :
                      u.role === "provider" ? "bg-blue-500/10 text-blue-500 border border-blue-500/20" :
                      "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                    }`}>
                      {u.role}
                    </span>
                  </td>
                </tr>
              ))}
            </Table>
          )}

          {activeTab === "services" && (
            <Table headers={["Designation", "Classification", "Node Origin", "Purge"]}>
              {services.map((s) => (
                <tr key={s._id} className="border-t border-white/5 hover:bg-white/[0.02]">
                  <td className="p-4 font-bold text-white">{s.title}</td>
                  <td className="p-4 text-xs font-mono uppercase text-slate-500">{s.category}</td>
                  <td className="p-4 text-slate-400">{s.provider?.user?.name || "SYS-GHOST"}</td>
                  <td className="p-4">
                    <button
                      onClick={() => handleDeleteService(s._id)}
                      disabled={deletingId === s._id}
                      className="p-2 text-slate-600 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </Table>
          )}

          {activeTab === "bookings" && (
            <Table headers={["Service Protocol", "Target Client", "Status"]}>
              {bookings.map((b) => (
                <tr key={b._id} className="border-t border-white/5 hover:bg-white/[0.02]">
                  <td className="p-4 text-white">{b.service?.title || "Unknown"}</td>
                  <td className="p-4 text-slate-400">{b.user?.name || "Unknown"}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${b.status === 'completed' ? 'bg-emerald-500' : 'bg-yellow-500'}`} />
                      <span className="text-xs uppercase font-mono tracking-tighter">{b.status}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </Table>
          )}
        </div>
      </div>
    </div>
  );
};

/* --- SUPPORTING COMPONENTS --- */

function Metric({ icon, label, value, color }) {
  return (
    <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-3">
      <div className={color}>{icon}</div>
      <div>
        <p className="text-[8px] uppercase text-slate-500 tracking-widest">{label}</p>
        <p className={`text-[10px] font-bold ${color}`}>{value}</p>
      </div>
    </div>
  );
}

function SummaryCard({ icon, title, value, subtitle }) {
  return (
    <div className="bg-white/[0.03] border border-white/10 p-6 rounded-[2rem] hover:border-white/20 transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-white/5 rounded-2xl">{icon}</div>
        <div className="text-4xl font-black text-white tracking-tighter">{value}</div>
      </div>
      <p className="text-sm font-bold text-slate-200">{title}</p>
      <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
    </div>
  );
}

function Table({ headers, children }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-white/5 text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-4">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="text-sm">{children}</tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;