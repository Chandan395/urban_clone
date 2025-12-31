import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getToken } from "../utils/auth";
import { 
  Plus, 
  UploadCloud, 
  Tag, 
  DollarSign, 
  AlignLeft, 
  Layers,
  ChevronRight 
} from "lucide-react";

const API = "http://localhost:5000/api";

const AddService = () => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const categories = [
    "Cleaning", "Plumbing", "Electrical", "Carpentry", 
    "Salon", "Painting", "Home Appliance Repair", 
    "Pest Control", "Fitness & Yoga", "Gardening",
  ];

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !category || !price) {
      toast.error("Required fields missing");
      return;
    }

    const fd = new FormData();
    fd.append("title", title);
    fd.append("category", category);
    fd.append("description", description);
    fd.append("price", price);
    if (imageFile) fd.append("image", imageFile);

    setLoading(true);
    try {
      const token = getToken();
      if (!token) {
        toast.error("Session expired");
        setLoading(false);
        return;
      }

      const res = await fetch(`${API}/services`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Deployment failed");

      toast.success("Service Deployed Successfully");
      navigate(`/services/${data.service._id}`);
    } catch (err) {
      toast.error(err.message || "System error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 py-12 px-4 relative overflow-hidden">
      {/* Background Aura */}
      <div className="absolute top-[-10%] left-[20%] w-[60%] h-[40%] bg-blue-600/10 blur-[140px] rounded-full" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <header className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase">List Capability</h2>
            <p className="text-slate-500 font-mono text-[10px] tracking-[0.3em] uppercase mt-2">New Service Deployment Protocol</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-blue-400 font-mono text-xs bg-blue-500/5 px-4 py-2 rounded-full border border-blue-500/20">
            <Layers size={14} /> Provider Node: Active
          </div>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Media Upload */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-6 backdrop-blur-xl">
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-4 block ml-2">Visual Representation</label>
              
              <div className="relative group aspect-square rounded-[2rem] border-2 border-dashed border-white/10 hover:border-blue-500/50 transition-all overflow-hidden flex flex-col items-center justify-center bg-black/40">
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-6">
                    <UploadCloud size={48} className="mx-auto text-slate-600 group-hover:text-blue-400 transition-colors mb-4" />
                    <p className="text-sm text-slate-400">Drag imagery or click to browse</p>
                  </div>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageChange} 
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
              <p className="text-[10px] text-slate-500 mt-4 text-center italic">Supported formats: JPG, PNG, WEBP (Max 5MB)</p>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-xl space-y-6">
              
              {/* Title Field */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-1">
                  <Plus size={12} className="text-blue-400" /> Service Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Master Carpentry"
                  className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/50 transition-all placeholder:text-slate-700"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Category Field */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-1">
                    <Tag size={12} className="text-blue-400" /> Taxonomy
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/50 transition-all appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-zinc-900">Select Category</option>
                    {categories.map((c) => (
                      <option key={c} value={c} className="bg-zinc-900">{c}</option>
                    ))}
                  </select>
                </div>

                {/* Price Field */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-1">
                    <DollarSign size={12} className="text-blue-400" /> Base Rate
                  </label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/50 transition-all placeholder:text-slate-700"
                  />
                </div>
              </div>

              {/* Description Field */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-1">
                  <AlignLeft size={12} className="text-blue-400" /> Strategic Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Outline the scope of work..."
                  rows="4"
                  className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/50 transition-all placeholder:text-slate-700 resize-none"
                />
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full group flex items-center justify-center gap-3 py-5 rounded-[1.5rem] font-bold uppercase tracking-widest text-sm transition-all duration-500 ${
                  loading 
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
                  : "bg-gradient-to-r from-blue-600 to-blue-400 text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:scale-[1.01]"
                }`}
              >
                {loading ? "Transmitting..." : "Initialize Service"}
                {!loading && <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddService;