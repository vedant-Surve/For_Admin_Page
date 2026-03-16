import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowRight, MapPin, BarChart3, Lightbulb } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import { useAuth } from "../../context/AuthContext";

// Swiper Styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Local Images
import ForestRoad from "../_3.jpeg";
import Underwater from "../At.jpeg";
import Lamppost from "../Lamppost.jpeg";
import Flood from "../download.jpeg";

const CivicLensLanding = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isLoggedIn = !!user;
  

  const galleryImages = [
    { src: ForestRoad, alt: "Infrastructure Issues" },
    { src: Underwater, alt: "Environmental Concerns" },
    { src: Lamppost, alt: "Utility Maintenance" },
    { src: Flood, alt: "Urban Flooding" },
  ];

  return (
    <div className="relative min-h-screen bg-[#050d0a] text-white font-instrument flex flex-col overflow-x-hidden">
      
      {/* --- BACKGROUND BLUR SYSTEM --- */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[1000px] h-[1000px] bg-emerald-900/20 blur-[150px] rounded-full" />
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[10%] w-[80%] h-[400px] bg-emerald-800/15 blur-[130px] rounded-full" />
      </div>

      {/* --- NAVBAR --- */}
      <nav className="flex justify-center py-8 px-4 w-full relative z-50">
        <div className="bg-white/5 backdrop-blur-2xl rounded-full px-8 md:px-12 py-4 flex items-center justify-between md:justify-center gap-6 md:gap-16 border border-white/10 text-sm font-medium text-gray-300 w-full max-w-fit shadow-2xl">
          <Link to="#" className="hover:text-emerald-400 transition-colors uppercase tracking-widest text-[10px] md:text-xs">About</Link>
          <Link to="#" className="hover:text-emerald-400 transition-colors uppercase tracking-widest text-[10px] md:text-xs">Contact</Link>
          <Link to="#" className="hover:text-emerald-400 transition-colors uppercase tracking-widest text-[10px] md:text-xs">Complaints</Link>
          <Link to="#" className="hover:text-emerald-400 transition-colors uppercase tracking-widest text-[10px] md:text-xs">Help</Link>

          {/* Conditional Auth Links */}
          {!isLoggedIn ? (
            <div className="flex items-center gap-6 border-l border-white/10 pl-6 md:pl-10">
              <Link to="/login" className="hover:text-emerald-400 transition-colors whitespace-nowrap uppercase tracking-widest text-[10px] md:text-xs">
                Login
              </Link>
              <Link to="/signup" className="hover:text-emerald-400 transition-colors whitespace-nowrap uppercase tracking-widest text-[10px] md:text-xs">
                Signup
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-6 border-l border-white/10 pl-6 md:pl-10">
              <span className="text-emerald-400 text-[10px] uppercase hidden md:block tracking-widest">Active: {user.role}</span>
              <button 
                onClick={logout}
                className="text-red-400 hover:text-red-300 transition-colors whitespace-nowrap font-bold uppercase tracking-widest text-[10px] md:text-xs"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative max-w-5xl mx-auto text-center pt-24 pb-20 px-4">
        <h1 className="text-4xl md:text-7xl font-medium font-instrument tracking-tight mb-4 text-white">
  CIVICLENS
</h1>

        <p className="text-xl md:text-4xl italic font-light mb-8 tracking-tight">
          From Complaint to Resolution — With Accountability.
        </p>

        <p className="text-base text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
          Report civic issues, track progress in real time, and know exactly who is responsible.
          CivicLens builds transparency between citizens and authorities.
        </p>

        <button
  onClick={() => {
    if (!isLoggedIn) {
      navigate("/signup");
    } else {
      // Direct based on role
      if (user?.role === "Government Authority") {
        navigate("/authority");
      } else if (user?.role === "Admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    }
  }}
  className="bg-[#00592E] hover:bg-[#007a3f] text-white px-20 py-3.5 rounded-full font-bold text-lg transition-all shadow-[0_0_40px_rgba(0,89,46,0.3)] active:scale-95"
>
  Get Started
</button>
      </header>

      {/* --- AUTO IMAGE CAROUSEL --- */}
      <section className="mb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={true}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {galleryImages.map((img, i) => (
              <SwiperSlide key={i}>
                <div className="h-[480px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl relative group">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
                    <p className="text-emerald-400 font-bold tracking-[0.3em] uppercase text-xs">{img.alt}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* --- METRICS SECTION --- */}
      <section className="px-6 mb-40">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-[#071a12] to-[#03110b] border border-emerald-900/40 rounded-[3rem] px-8 md:px-12 py-20 text-center shadow-2xl relative overflow-hidden">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Accountability You Can Measure</h2>
            <p className="text-gray-400 mb-16 max-w-2xl mx-auto">Real metrics from real resolutions. No hidden data, no empty promises.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
              {[
                { label: "Active users", value: "15,000+" },
                { label: "Resolution rate", value: "92%" },
                { label: "Response time", value: "2.4 Days" },
                { label: "Transparency", value: "100%" },
              ].map((stat, idx) => (
                <div key={idx} className="bg-[#0a2b1d]/40 backdrop-blur-xl p-10 rounded-[2rem] border border-emerald-800/20 hover:border-emerald-500/40 transition-all group">
                  <div className="text-4xl font-bold mb-3 group-hover:text-emerald-400 transition-colors">{stat.value}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 mb-40 items-center">
        <div>
          <h2 className="text-5xl font-bold mb-8 leading-tight">Ready to Make a<br/>Difference?</h2>
          <p className="text-gray-400 mb-10 text-lg leading-relaxed">
            Join thousands of citizens actively improving their city by reporting issues and suggesting improvements.
          </p>
          <button onClick={() => navigate("/signup")} className="bg-[#00592E] hover:bg-[#007a3f] text-white px-10 py-4 rounded-xl font-bold inline-flex items-center gap-3 group transition-all">
            Get Started Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="space-y-6">
          <FeatureCard title="Pin Your Issue" icon={<MapPin className="text-emerald-500" />} desc="Use GPS or search to mark the exact location of the civic problem." />
          <FeatureCard title="Track Progress" icon={<BarChart3 className="text-emerald-500" />} desc="Follow each stage from submission to resolution with authority updates." />
          <FeatureCard title="Idea Lab" icon={<Lightbulb className="text-emerald-500" />} desc="Vote, support, and collaborate on community improvements in your locality." />
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="mt-auto border-t border-emerald-900/20 pt-20 pb-12 px-8 bg-[#020705] text-center">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-4 tracking-tighter uppercase font-instrument">CIVICLENS</h3>
          <p className="text-gray-500 text-sm leading-relaxed max-w-md mx-auto">
            Transparent civic engagement for better communities. Built for accountability and efficiency.
          </p>
          <div className="flex justify-center gap-8 mt-10 text-xs text-gray-600 uppercase tracking-widest">
            <Link to="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-emerald-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>

      {/* Custom Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        .swiper-pagination-bullet { background: #10b981 !important; opacity: 0.3; }
        .swiper-pagination-bullet-active { opacity: 1; width: 30px; border-radius: 4px; transition: width 0.3s; }
        .swiper-button-next, .swiper-button-prev { color: #10b981 !important; transform: scale(0.6); }
      `}} />
    </div>
  );
};

const FeatureCard = ({ title, desc, icon }) => (
  <div className="bg-gradient-to-r from-[#0a2b1d] to-transparent p-8 rounded-[2rem] border-l-4 border-emerald-600 hover:from-[#0d3625] transition-all flex gap-6 items-start">
    <div className="p-3 bg-emerald-950 rounded-xl border border-emerald-800/50">{icon}</div>
    <div>
      <h4 className="font-bold text-xl mb-2 tracking-tight">{title}</h4>
      <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default CivicLensLanding;