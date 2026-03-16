import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import ReportModal from '../Components/ReportModal';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Swiper Styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import '../../App.css'; 

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const successStories = [
    { 
      id: 1, 
      before: "/garbagesea.jpeg", 
      after: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400", 
      text: "River cleaned within 24hr after complaint" 
    },
    { 
      id: 2, 
      before: "/roadpot.jpeg", 
      after: "/cleanroad.jpeg",
      text: "Potholes cleared from the road"
    },
    { 
      id: 3, 
      before: "garbagepark.jpeg", 
      after: "/cleanpark.jpeg", 
      text: "Public park restored" 
    }
  ];

  return (
    <div className="user-dash-container bg-[#050d0a] min-h-screen text-white font-sans">
      <nav className="dash-nav flex justify-between items-center p-6 border-b border-white/5 bg-[#08100d]">
        <div className="text-2xl font-bold text-white tracking-[0.1em] uppercase">CIVICLENS</div>
        <div className="nav-right flex items-center gap-6">
          <span className="text-xs uppercase tracking-wider opacity-70">Welcome, {user?.username || user?.email}</span>
          <button onClick={logout} className="text-red-400 font-bold uppercase text-xs tracking-widest hover:text-red-300 transition-colors">Logout</button>
        </div>
      </nav>

      <main className="dash-main max-w-7xl mx-auto p-8">
        <section className="dash-hero text-center py-16">
          <h1 className='text-5xl md:text-5xl font-black mb-2 font-instrument tracking-tighter'>Help improve your Community</h1>
          <p className='text-gray-400 text-lg font-light md:text-1xl max-w-2xl mx-auto'>Report local issues easily and get them fixed with transparency and real-time tracking.</p>
        </section>

        {/* --- HORIZONTAL CAROUSEL SECTION --- */}
        <div className="my-12 px-4">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={true}
            breakpoints={{
              768: { slidesPerView: 2 },
            }}
            className="pb-16"
          >
            {successStories.map((story) => (
              <SwiperSlide key={story.id}>
                <div className="impact-card bg-[#08100d] p-6 rounded-[2.5rem] border border-white/5 shadow-2xl h-full flex flex-col">
                  <div className="comparison-container flex gap-3 mb-6 flex-1">
                    <div className="relative flex-1 rounded-3xl overflow-hidden group">
                      <img src={story.before} alt="Before" className="w-full h-56 object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                      <span className="absolute top-4 left-4 bg-black/80 px-3 py-1 text-[10px] rounded-full uppercase font-black tracking-widest border border-white/10">Before</span>
                    </div>
                    <div className="relative flex-1 rounded-3xl overflow-hidden border border-emerald-500/30 group">
                      <img src={story.after} alt="After" className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700" />
                      <span className="absolute top-4 left-4 bg-emerald-600 px-3 py-1 text-[10px] rounded-full uppercase font-black tracking-widest shadow-lg">After</span>
                    </div>
                  </div>
                  <p className="impact-caption text-emerald-400 font-medium italic text-center tracking-wide mt-2">"{story.text}"</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* --- CENTRAL ACTION HUB --- */}
        <section className="py-24 bg-gradient-to-br from-[#071a12] to-[#03110b] rounded-[4rem] border border-emerald-900/40 text-center shadow-inner relative overflow-hidden">
          <div className="absolute inset-0 bg-emerald-500/5 blur-[100px] rounded-full -z-10" />
          <h2 className="text-4xl font-black mb-4 uppercase tracking-tight">Ready to make a difference?</h2>
          <p className="text-gray-400 mb-10 max-w-md mx-auto italic">Submit your report and let our automated SLA tracking system take care of the rest.</p>
          <button 
            className="bg-[#00592E] hover:bg-emerald-500 text-white px-20 py-5 rounded-full font-black uppercase tracking-widest transition-all active:scale-95 shadow-[0_0_40px_rgba(0,89,46,0.3)]"
            onClick={() => setIsModalOpen(true)}
          >
            Report an issue
          </button>
        </section>
      </main>

      {/* Footer Features Bar */}
      <footer className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-3 gap-12 border-t border-white/5 mt-10">
          <div className="flex items-center gap-4 group">
            <div className="text-3xl bg-[#08100d] p-4 rounded-2xl border border-white/5 group-hover:border-emerald-500/50 transition-colors">📋</div>
            <div>
              <h3 className="font-bold uppercase text-xs tracking-widest text-emerald-500 mb-1">How it Works</h3>
              <p className="text-gray-500 text-xs">Submit a complaint with photos and location in minutes.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 group">
            <div className="text-3xl bg-[#08100d] p-4 rounded-2xl border border-white/5 group-hover:border-emerald-500/50 transition-colors">⚙️</div>
            <div>
              <h3 className="font-bold uppercase text-xs tracking-widest text-emerald-500 mb-1">Quick response</h3>
              <p className="text-gray-500 text-xs">Automated escalation ensures issues are addressed fast.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 group">
            <div className="text-3xl bg-[#08100d] p-4 rounded-2xl border border-white/5 group-hover:border-emerald-500/50 transition-colors">📑</div>
            <div>
              <h3 className="font-bold uppercase text-xs tracking-widest text-emerald-500 mb-1">Real results</h3>
              <p className="text-gray-500 text-xs">Full transparency on every resolution in your area.</p>
            </div>
          </div>
      </footer>

      <ReportModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Custom Styles for Swiper Pagination */}
      <style dangerouslySetInnerHTML={{ __html: `
        .swiper-pagination-bullet { background: #10b981 !important; }
        .swiper-button-next, .swiper-button-prev { color: #10b981 !important; transform: scale(0.6); }
      `}} />
    </div>
  );
};

export default UserDashboard;