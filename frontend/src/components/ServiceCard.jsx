import React from "react";
import { useNavigate } from "react-router-dom";
import { getUser } from "../utils/auth";
import { FiArrowRight, FiTag, FiUser, FiZap } from "react-icons/fi";
import toast from "react-hot-toast";

export default function ServiceCard({ service }) {
  const navigate = useNavigate();
  const user = getUser();

  function handleClick() {
    if (!user) {
      toast.error("Authentication required to access service details");
      navigate("/login");
    } else {
      navigate(`/services/${service._id}`);
    }
  }

  return (
    <div 
      onClick={handleClick}
      className="group relative bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-[2rem] p-4 hover:border-emerald-500/50 transition-all duration-500 cursor-pointer overflow-hidden flex flex-col h-full"
    >
      {/* Image Container with Overlay */}
      <div className="relative h-48 w-full overflow-hidden rounded-2xl mb-5">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60" />
        <img
          src={service?.image || "https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=400"}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Category Badge - Floating over image */}
        <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-[9px] font-bold uppercase tracking-widest text-emerald-400">
          <FiZap size={10} /> {service.category}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-grow px-2">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-black text-white tracking-tighter uppercase line-clamp-1 group-hover:text-emerald-400 transition-colors">
            {service.title}
          </h3>
        </div>

        <p className="text-slate-500 text-xs leading-relaxed mb-6 line-clamp-2 font-medium">
          {service.description || "System protocol for premium home maintenance and professional assistance."}
        </p>

        {/* Technical Specs / Pricing */}
        <div className="mt-auto space-y-4">
          <div className="flex items-center justify-between border-t border-white/5 pt-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5">
                <FiUser className="text-slate-400" size={14} />
              </div>
              <div>
                <p className="text-[8px] uppercase tracking-widest text-slate-600 font-bold">Expert</p>
                <p className="text-[10px] text-slate-300 font-bold uppercase">{service.provider?.user?.name?.split(' ')[0] || "Verified"}</p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-[8px] uppercase tracking-widest text-slate-600 font-bold">Access Fee</p>
              <p className="text-lg font-black text-white">
                ₹{service.price ? service.price.toLocaleString() : "---"}
              </p>
            </div>
          </div>

          {/* Interactive Button Logic */}
          <div className="relative w-full overflow-hidden rounded-xl bg-white/5 group-hover:bg-emerald-500 transition-all duration-500 py-3 flex items-center justify-center gap-2 group-hover:gap-4">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white group-hover:text-black transition-colors">
              Access Service
            </span>
            <FiArrowRight className="text-emerald-500 group-hover:text-black group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </div>

      {/* Subtle bottom glow effect on hover */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-2/3 h-10 bg-emerald-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
}