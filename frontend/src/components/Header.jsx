import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getUser, logout } from "../utils/auth";
import { FiMenu, FiX, FiLogOut, FiUser, FiGrid, FiPlusSquare, FiBookOpen, FiShield } from "react-icons/fi";

export default function Header() {
  const user = getUser();
  const navigate = useNavigate();
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isUser = user?.role === "user";
  const isProvider = user?.role === "provider";
  const isAdmin = user?.role === "admin";

  // Handle scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleLogout() {
    logout();
    setOpenMenu(false);
    navigate("/login");
  }

  // Helper for active link styling
  const isActive = (path) => location.pathname === path;

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      isScrolled ? "py-3" : "py-6"
    }`}>
      <div className="container mx-auto px-4">
        <nav className={`relative flex justify-between items-center px-6 py-3 rounded-[2rem] border transition-all duration-500 ${
          isScrolled 
          ? "bg-black/60 backdrop-blur-xl border-white/10 shadow-2xl" 
          : "bg-transparent border-transparent"
        }`}>
          
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
              <span className="text-black font-black text-xl italic">U</span>
            </div>
            <span className="text-2xl font-black text-white tracking-tighter uppercase italic group-hover:text-emerald-400 transition-colors">
              Urban<span className="text-emerald-500 group-hover:text-white">Ease</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <NavLink to="/services" label="Services" active={isActive("/services")} />

            {isUser && <NavLink to="/bookings" label="My Bookings" active={isActive("/bookings")} />}

            {isProvider && (
              <div className="flex items-center gap-6 pl-6 border-l border-white/10">
                <NavLink to="/provider" label="Dashboard" active={isActive("/provider")} />
                <NavLink to="/provider/add-service" label="Deploy Service" active={isActive("/provider/add-service")} />
                <NavLink to="/provider/bookings" label="Operations" active={isActive("/provider/bookings")} />
              </div>
            )}

            {isAdmin && <NavLink to="/admin" label="Core System" active={isActive("/admin")} color="text-red-500" />}

            {!user ? (
              <Link
                to="/login"
                className="bg-white text-black px-6 py-2 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-emerald-500 transition-all hover:scale-105 shadow-lg shadow-emerald-500/10"
              >
                Authorize
              </Link>
            ) : (
              <div className="relative group">
                <button
                  onClick={() => setOpenMenu(!openMenu)}
                  className="flex items-center gap-3 pl-4 border-l border-white/10 group"
                >
                  <div className="text-right hidden sm:block">
                    <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Operator</p>
                    <p className="text-sm font-bold text-white uppercase">{user.name?.split(" ")[0]}</p>
                  </div>
                  <div className="relative">
                    <img
                      src={`https://ui-avatars.com/api/?name=${user.name}&background=10b981&color=fff`}
                      alt="profile"
                      className="w-10 h-10 rounded-xl border border-white/10 group-hover:border-emerald-500 transition-colors"
                    />
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-black rounded-full animate-pulse" />
                  </div>
                </button>

                {/* Profile Dropdown */}
                {openMenu && (
                  <div className="absolute right-0 mt-4 w-56 bg-[#0a0a0a] backdrop-blur-2xl border border-white/10 rounded-2xl p-2 shadow-2xl animate-in fade-in slide-in-from-top-4">
                    <Link
                      to="/profile"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-slate-300 hover:text-white transition-all font-mono text-xs uppercase tracking-widest"
                      onClick={() => setOpenMenu(false)}
                    >
                      <FiUser className="text-emerald-500" /> Identity Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/10 text-red-500 transition-all font-mono text-xs uppercase tracking-widest"
                    >
                      <FiLogOut /> Termination
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-white" onClick={() => setOpenMenu(!openMenu)}>
            {openMenu ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile Sidebar */}
      {openMenu && (
        <div className="lg:hidden fixed inset-0 bg-black/95 z-[90] flex flex-col p-8 pt-24 animate-in fade-in">
          <div className="space-y-6">
             <MobileLink to="/services" label="Services" icon={<FiGrid/>} onClick={() => setOpenMenu(false)}/>
             {isUser && <MobileLink to="/bookings" label="My Bookings" icon={<FiBookOpen/>} onClick={() => setOpenMenu(false)}/>}
             {isProvider && (
               <>
                 <MobileLink to="/provider" label="Dashboard" icon={<FiShield/>} onClick={() => setOpenMenu(false)}/>
                 <MobileLink to="/provider/add-service" label="Add Service" icon={<FiPlusSquare/>} onClick={() => setOpenMenu(false)}/>
               </>
             )}
             {user ? (
               <button onClick={handleLogout} className="flex items-center gap-4 text-red-500 font-black uppercase tracking-widest text-xl">
                 <FiLogOut /> Logout
               </button>
             ) : (
               <Link to="/login" className="text-emerald-500 font-black uppercase tracking-widest text-2xl" onClick={() => setOpenMenu(false)}>
                 Authorize
               </Link>
             )}
          </div>
        </div>
      )}
    </header>
  );
}

/* Sub-components for cleanliness */
const NavLink = ({ to, label, active, color = "text-slate-400" }) => (
  <Link
    to={to}
    className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-all hover:text-emerald-400 ${
      active ? "text-emerald-500 font-bold" : color
    }`}
  >
    {label}
  </Link>
);

const MobileLink = ({ to, label, icon, onClick }) => (
  <Link to={to} onClick={onClick} className="flex items-center gap-4 text-white font-black uppercase tracking-widest text-2xl hover:text-emerald-500 transition-colors">
    {icon} {label}
  </Link>
);