import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiCalendar, FiMapPin, FiUser, FiInfo, FiZap, FiChevronLeft } from "react-icons/fi";
import toast from "react-hot-toast";

function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [date, setDate] = useState("");
  const [address, setAddress] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    async function loadService() {
      try {
        const res = await fetch(`http://localhost:5000/api/services/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load");
        setService(data);
      } catch (err) {
        toast.error("Failed to retrieve service data");
      } finally {
        setIsLoading(false);
      }
    }
    loadService();
  }, [id]);

  async function handleBooking() {
    const auth = JSON.parse(localStorage.getItem("user"));

    if (!auth) {
      toast.error("Authentication required for booking");
      return navigate("/login");
    }

    if (auth.role !== "user") {
      toast.error("Access denied: Provider accounts cannot book");
      return;
    }

    if (!date || !address) {
      toast.error("Please provide schedule and location");
      return;
    }

    setIsBooking(true);
    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify({ serviceId: id, date, address }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      toast.success("Service Protocol Initiated!");
      setDate("");
      setAddress("");
      navigate("/history"); // Suggestion: Redirect to history
    } catch (err) {
      toast.error(err.message || "Booking sequence failed");
    } finally {
      setIsBooking(false);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-2 border-white/5 border-t-blue-500 rounded-full animate-spin mb-4" />
        <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">Scanning Network...</p>
      </div>
    );
  }

  if (!service) return null;

  return (
    <div className="min-h-screen bg-[#050505] text-white py-20 px-4 relative overflow-hidden">
      {/* Background Aura */}
      <div className="absolute top-0 left-0 w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-8 font-mono text-xs uppercase tracking-widest"
        >
          <FiChevronLeft /> Back to Directory
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* LEFT SIDE: Service Intel */}
          <div className="space-y-8">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <img 
                src={service.image || "https://via.placeholder.com/800x600"} 
                alt={service.title}
                className="relative rounded-[2.5rem] w-full aspect-video object-cover border border-white/10"
              />
            </div>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest">
                <FiZap size={12} /> {service.category || "General"}
              </div>
              <h1 className="text-5xl font-black tracking-tighter uppercase">{service.title}</h1>
              <p className="text-slate-400 leading-relaxed text-lg">{service.description}</p>
            </div>

            <div className="flex items-center gap-6 p-6 rounded-3xl bg-white/[0.02] border border-white/5">
              <div className="p-4 rounded-2xl bg-white/5">
                <FiUser className="text-blue-500 text-xl" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Verified Provider</p>
                <p className="text-lg font-bold">{service.provider?.user?.name || "System Operator"}</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Booking Terminal */}
          <div className="bg-white/[0.03] backdrop-blur-3xl p-8 md:p-10 rounded-[3rem] border border-white/10 shadow-2xl sticky top-24">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h3 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold mb-1">Service Fee</h3>
                <p className="text-4xl font-black">₹{service.price}</p>
              </div>
              <FiInfo className="text-slate-600 hover:text-white cursor-pointer transition-colors" />
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1 font-bold">Schedule Execution</label>
                <div className="relative">
                  <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="datetime-local"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white outline-none focus:border-blue-500/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1 font-bold">Deployment Address</label>
                <div className="relative">
                  <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Enter coordinates or street address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-800 outline-none focus:border-blue-500/50 transition-all"
                  />
                </div>
              </div>

              <button
                onClick={handleBooking}
                disabled={isBooking}
                className={`w-full group mt-4 flex items-center justify-center gap-3 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs transition-all duration-500 ${
                  isBooking 
                  ? "bg-slate-800 text-slate-600 cursor-not-allowed" 
                  : "bg-white text-black hover:bg-blue-600 hover:text-white hover:scale-[1.02]"
                }`}
              >
                {isBooking ? (
                  <div className="w-5 h-5 border-2 border-slate-600 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Confirm Booking <FiZap className="group-hover:animate-pulse" /></>
                )}
              </button>
            </div>

            <p className="text-center text-[9px] text-slate-600 font-mono mt-8 uppercase tracking-widest">
              Secure Transaction // UrbanEase Auth-v2
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ServiceDetails;