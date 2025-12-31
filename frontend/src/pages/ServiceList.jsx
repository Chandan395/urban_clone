import React, { useEffect, useState } from "react";
import ServiceCard from "../components/ServiceCard";
import { FiSearch, FiSliders, FiCpu, FiGrid } from "react-icons/fi";
import toast from "react-hot-toast";

function ServiceList() {
  const [services, setServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredServices, setFilteredServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadServices() {
      try {
        const res = await fetch("http://localhost:5000/api/services");
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load services");

        setServices(data);
        setFilteredServices(data);
      } catch (err) {
        toast.error("Network synchronization failed");
      } finally {
        setIsLoading(false);
      }
    }
    loadServices();
  }, []);

  useEffect(() => {
    const q = searchTerm.toLowerCase();
    const list = services.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    );
    setFilteredServices(list);
  }, [searchTerm, services]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-2 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mb-4" />
        <p className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.3em]">Querying Global Registry...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white py-20 px-6 relative overflow-hidden">
      
      {/* Dynamic Background Auras */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
              <FiGrid className="text-emerald-500" size={20} />
              <span className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.4em]">Service Directory</span>
            </div>
            <h2 className="text-5xl font-black tracking-tighter uppercase leading-none">
              Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Excellence</span>
            </h2>
          </div>

          {/* Command Search Bar */}
          <div className="relative w-full max-w-xl group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-[2rem] blur opacity-75 group-focus-within:opacity-100 transition duration-500" />
            <div className="relative flex items-center bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] px-6 py-4">
              <FiSearch className="text-slate-500 mr-4" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search protocols (Cleaning, Repair, Beauty...)"
                className="w-full bg-transparent outline-none text-white placeholder:text-slate-700 font-medium"
              />
              <div className="hidden sm:flex items-center gap-2 ml-4 pl-4 border-l border-white/10 text-slate-500">
                <FiSliders size={18} className="cursor-pointer hover:text-emerald-400 transition-colors" />
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        {filteredServices.length === 0 ? (
          <div className="bg-white/[0.02] border border-dashed border-white/5 rounded-[3rem] p-24 text-center">
            <FiCpu className="mx-auto text-slate-800 mb-6" size={48} />
            <p className="text-slate-600 font-mono text-sm uppercase tracking-widest">No matching service nodes found.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service._id}
                className="group relative"
              >
                {/* Visual Lift Effect for the ServiceCard */}
                <div className="absolute -inset-2 bg-gradient-to-b from-emerald-500/10 to-transparent rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
                <div className="relative transform transition-all duration-500 group-hover:-translate-y-3">
                  <ServiceCard service={service} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Subtle Footer Tag */}
      <div className="mt-24 text-center">
        <p className="text-[10px] font-mono text-slate-800 uppercase tracking-[0.5em]">UrbanEase Infrastructure Layer // 2025</p>
      </div>
    </div>
  );
}

export default ServiceList;