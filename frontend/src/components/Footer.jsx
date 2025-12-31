import { Link } from "react-router-dom";
import {
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiLinkedin,
  FiCpu,
  FiGlobe,
} from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="relative bg-[#050505] text-slate-400 py-16 overflow-hidden border-t border-white/5">
      {/* Subtle Background Glows */}
      <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Identity */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-black text-white tracking-tighter uppercase mb-2">
                Urban<span className="text-emerald-500">Ease</span>
              </h3>
              <p className="text-sm leading-relaxed text-slate-500 font-medium">
                The next-generation infrastructure for premium home services. 
                Connecting elite providers with discerning users.
              </p>
            </div>
            
            <div className="flex space-x-5">
              {[FiFacebook, FiTwitter, FiInstagram, FiLinkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="p-2 rounded-lg bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Matrix */}
          <FooterNav 
            title="Registry" 
            links={[
              { label: "About Collective", to: "/about" },
              { label: "Service Index", to: "/services" },
              { label: "Career Nodes", to: "/careers" },
              { label: "Direct Signal", to: "/contact" },
            ]} 
          />

          <FooterNav 
            title="Clients" 
            links={[
              { label: "Browse Assets", to: "/services" },
              { label: "Command Center", to: "/help" },
              { label: "Safety Protocols", to: "/safety" },
              { label: "Legal Ledger", to: "/terms" },
            ]} 
          />

          <FooterNav 
            title="Providers" 
            links={[
              { label: "Partner Onboarding", to: "/register" },
              { label: "Resource Library", to: "/resources" },
              { label: "Technical Support", to: "/support" },
              { label: "Data Privacy", to: "/privacy" },
            ]} 
          />
        </div>

        {/* Bottom Metadata Section */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-slate-600">
              <FiCpu className="text-emerald-500" />
              <span>System Status: Optimal</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-slate-600">
              <FiGlobe className="text-blue-500" />
              <span>Region: Global-Alpha</span>
            </div>
          </div>
          
          <p className="text-[10px] font-mono text-slate-700 uppercase tracking-widest">
            &copy; 2025 UrbanEase Collective // All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

/* --- Sub-component for scannability --- */
const FooterNav = ({ title, links }) => (
  <nav className="space-y-6">
    <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">
      {title}
    </h4>
    <ul className="space-y-3">
      {links.map((link, idx) => (
        <li key={idx}>
          <Link 
            to={link.to} 
            className="text-sm font-medium hover:text-emerald-400 transition-colors duration-200 block"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

export default Footer;