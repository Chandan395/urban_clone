import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getToken } from "../utils/auth";
import { 
  Edit3, 
  Settings2, 
  Image as ImageIcon, 
  Upload, 
  Save, 
  ArrowLeft,
  Info
} from "lucide-react";

const API = "http://localhost:5000/api";

export default function EditService() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  const categories = [
    "Cleaning", "Plumbing", "Electrical", "Carpentry",
    "Salon", "Painting", "Home Appliance Repair",
    "Pest Control", "Fitness & Yoga", "Gardening",
  ];

  useEffect(() => {
    async function loadService() {
      try {
        const res = await fetch(`${API}/services/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load");

        setTitle(data.title || "");
        setCategory(data.category || "");
        setDescription(data.description || "");
        setPrice(data.price || "");
        setImage(data.image || "");
      } catch (err) {
        toast.error("Calibration sync failed");
      } finally {
        setIsFetching(false);
      }
    }
    loadService();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const token = getToken();
      if (!token) {
        toast.error("Auth Token Missing");
        return;
      }

      let res;
      if (imageFile) {
        const fd = new FormData();
        fd.append("title", title);
        fd.append("category", category);
        fd.append("description", description);
        fd.append("price", price);
        fd.append("image", imageFile);

        res = await fetch(`${API}/services/${id}`, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
          body: fd,
        });
      } else {
        res = await fetch(`${API}/services/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ title, category, description, price, image }),
        });
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");

      toast.success("Parameters Updated");
      navigate("/provider");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 py-12 px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-emerald-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-mono uppercase tracking-widest">Abort Calibration</span>
        </button>

        <header className="mb-12">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
              <Settings2 className="text-emerald-500" size={24} />
            </div>
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Edit Capability</h2>
          </div>
          <p className="text-slate-500 font-mono text-[10px] tracking-[0.3em] uppercase">Service ID: {id.slice(-8)}</p>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Configuration */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white/[0.02] border border-white/5 backdrop-blur-3xl rounded-[2.5rem] p-8 space-y-6">
              
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold flex items-center gap-2">
                  <Edit3 size={12} /> Primary Label
                </label>
                <input
                  className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 transition-all"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Service Title"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold flex items-center gap-2">
                    Classification
                  </label>
                  <select
                    className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-emerald-500/50 transition-all appearance-none cursor-pointer"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  >
                    <option value="" className="bg-zinc-900 text-slate-400">Select Category</option>
                    {categories.map((c) => (
                      <option key={c} value={c} className="bg-zinc-900">{c}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold flex items-center gap-2">
                    Credit Value (₹)
                  </label>
                  <input
                    className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-emerald-500/50 transition-all"
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold flex items-center gap-2">
                  Manifest Description
                </label>
                <textarea
                  className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-emerald-500/50 transition-all resize-none"
                  rows="4"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Service Description"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Visual Preview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white/[0.02] border border-white/5 backdrop-blur-3xl rounded-[2.5rem] p-6">
              <label className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold mb-6 block">Visual Stream</label>
              
              <div className="relative group aspect-square rounded-[2rem] overflow-hidden border border-white/5 bg-black/60 mb-6">
                {(image || imageFile) ? (
                  <img
                    src={imageFile ? URL.createObjectURL(imageFile) : image}
                    alt="Preview"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-700">
                    <ImageIcon size={48} className="mb-2" />
                    <span className="text-xs font-mono tracking-widest">NO DATA</span>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                   <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono text-white truncate">
                      {imageFile ? imageFile.name : (image ? "Current.jpg" : "none")}
                   </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative group">
                  <div className="absolute inset-0 bg-emerald-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <label className="flex items-center justify-center gap-3 w-full py-4 border border-dashed border-white/10 rounded-xl cursor-pointer hover:border-emerald-500/40 transition-all">
                    <Upload size={18} className="text-emerald-500" />
                    <span className="text-xs font-bold text-slate-400">Upload New Matrix</span>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files[0])}
                    />
                  </label>
                </div>
                
                <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex gap-3 items-start">
                   <Info size={16} className="text-blue-400 mt-0.5" />
                   <p className="text-[10px] text-slate-500 leading-relaxed font-mono">
                      UPDATING THE IMAGE WILL REWRITE THE CDN CACHE FOR THIS CAPABILITY.
                   </p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full group flex items-center justify-center gap-3 py-5 rounded-[2rem] font-bold uppercase tracking-[0.2em] text-xs transition-all duration-500 ${
                isLoading 
                ? "bg-slate-800 text-slate-600 cursor-not-allowed" 
                : "bg-emerald-500 text-black hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:scale-[1.02]"
              }`}
            >
              <Save size={18} />
              {isLoading ? "Rewriting..." : "Commit Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}