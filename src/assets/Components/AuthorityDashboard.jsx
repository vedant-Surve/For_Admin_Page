import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, List, Flag, Clock, CheckCircle,
  LogOut, Search, X, MapPin, MessageSquare, History
} from 'lucide-react';

const AuthorityDashboard = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('All Complaints');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [auditModal, setAuditModal] = useState({ isOpen: false, type: '', reason: '' });

  const [auditHistory, setAuditHistory] = useState([
    { id: 'CL-20001', action: 'Approved', reason: 'Verified by field officer.', date: '2026-02-15' },
    { id: 'CL-19950', action: 'Rejected', reason: 'Duplicate report found.', date: '2026-02-14' }
  ]);

  const stats = [
    { label: 'Total Complaints', value: '1250' },
    { label: 'Pending', value: '8', icon: <Flag size={16} className="text-orange-400" /> },
    { label: 'In Progress', value: '14', icon: <Clock size={16} className="text-cyan-400" /> },
    { label: 'Resolved', value: '1236', icon: <CheckCircle size={16} className="text-emerald-400" /> },
  ];

  const complaints = [
    { id: 'CL-20678', type: 'Garbage', title: 'Overflowing garbage and litter in the park', location: 'Ravi Nagar', user: 'Anand Verma', time: '30 min ago', status: 'PENDING', desc: 'The trash bins in the central park have not been cleared for 3 days.', img: '/garbage.jpeg' },
    { id: 'CL-20679', type: 'Pothole', title: 'Large pothole in the main road', location: 'Rajendra Nagar', user: 'Sukhdev Singh', time: '1 hour ago', status: 'PENDING', desc: 'A deep pothole has formed near the metro pillar.', img: '/pothole.jpeg' },
    { id: 'CL-20680', type: 'Streetlight', title: 'Streetlight blinking/broken', location: 'Kesar Colony', user: 'Priya Sharma', time: '2 hours ago', status: 'IN PROGRESS', desc: 'The light at pole #45 is flickering.', img: '/streetlight.jpeg' },
  ];

  // FINAL SUBMIT LOGIC WITH ALERT
  const submitAuditAction = () => {
    if (!auditModal.reason.trim()) {
      alert("Please provide a reason for the audit trail.");
      return;
    }

    // 1. Audit Entry Create Karo
    const newLog = {
      id: selectedComplaint.id,
      action: auditModal.type === 'Approve' ? 'Approved' : 'Rejected',
      reason: auditModal.reason,
      date: new Date().toISOString().split('T')[0]
    };

    // 2. History mein Save Karo
    setAuditHistory([newLog, ...auditHistory]);

    // 3. Final Alert Dikhao
    alert(`SUCCESS: Report ${selectedComplaint.id} has been ${auditModal.type}ed and submitted to the system.`);

    // 4. Reset states aur Dashboard par wapas jao
    setAuditModal({ isOpen: false, type: '', reason: '' });
    setSelectedComplaint(null);
  };

  const filteredComplaints = complaints.filter(c => {
    const matchesTab = activeTab === 'All Complaints' || c.status === activeTab.toUpperCase();
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="flex h-screen w-full bg-[#0b1410] text-gray-200 overflow-hidden font-sans">

      {/* Sidebar */}
      <aside className="w-64 bg-[#08100d] border-r border-gray-800 flex flex-col shrink-0">
        <div className="h-20 flex items-center px-6 border-b border-white/5 cursor-pointer" onClick={() => navigate('/')}>
          <h1 className="text-2xl font-bold text-white tracking-[0.1em] uppercase">CIVICLENS</h1>
        </div>
        <nav className="flex-1 space-y-2 p-6">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={activeTab === 'Dashboard'} onClick={setActiveTab} />
          <NavItem icon={<List size={20} />} label="All Complaints" active={activeTab === 'All Complaints'} onClick={setActiveTab} />
          <NavItem icon={<Flag size={20} className="text-orange-400" />} label="Pending" active={activeTab === 'Pending'} onClick={setActiveTab} />
          <NavItem icon={<Clock size={20} className="text-cyan-400" />} label="In Progress" active={activeTab === 'In Progress'} onClick={setActiveTab} />
          <NavItem icon={<CheckCircle size={20} className="text-emerald-400" />} label="Resolved" active={activeTab === 'Resolved'} onClick={setActiveTab} />
          <NavItem icon={<History size={20} className="text-purple-400" />} label="Audit History" active={activeTab === 'Audit History'} onClick={setActiveTab} />
        </nav>
        <div className="p-6 border-t border-gray-800">
          <button onClick={() => { logout(); navigate('/'); }} className="flex items-center gap-3 text-red-400 font-bold uppercase text-xs tracking-widest"><LogOut size={20} /> Logout</button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 relative">
        <header className="px-8 py-4 flex justify-between border-b border-gray-800 bg-[#0b1410]">
          <div className="relative w-96">
            <Search className="absolute left-3 top-2.5 text-gray-500" size={18} />
            <input type="text" placeholder="Search..." className="w-full bg-[#16221d] border-none rounded-lg py-2 pl-10 text-white outline-none focus:ring-1 ring-emerald-500" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <div className="flex items-center gap-6">
            <span className="font-medium italic">Admin: Mr. Joshi</span>
            <img src="https://i.pravatar.cc/150?u=joshi" className="w-10 h-10 rounded-full border-2 border-emerald-500 shadow-sm" alt="Admin" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {activeTab === 'Audit History' ? (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white uppercase tracking-widest mb-8">System Audit Trail</h2>
              <div className="bg-[#16221d] rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
                <table className="w-full text-left">
                  <thead className="bg-[#0b1410] text-emerald-500 text-[10px] font-bold uppercase">
                    <tr>
                      <th className="px-6 py-4">Report ID</th>
                      <th className="px-6 py-4">Action Taken</th>
                      <th className="px-6 py-4">Reason / Comment</th>
                      <th className="px-6 py-4">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {auditHistory.map((log, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 text-white font-mono">{log.id}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${log.action === 'Approved' ? 'bg-emerald-900/40 text-emerald-400' : 'bg-red-900/40 text-red-400'}`}>
                            {log.action}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-400 text-sm italic">"{log.reason}"</td>
                        <td className="px-6 py-4 text-gray-500 text-xs">{log.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-4 gap-4 mb-10">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-[#062419] p-5 rounded-xl border border-white/5 shadow-inner">
                    <div className="flex items-center gap-2 mb-2">
                      {stat.icon || <List size={16} className="text-gray-400" />}
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</span>
                    </div>
                    <div className="text-3xl font-bold text-white">{stat.value}</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-6 pb-10">
                {filteredComplaints.length > 0 ? (
                  filteredComplaints.map((item, i) => (
                    <div key={i} className="bg-[#16221d] rounded-2xl overflow-hidden border border-gray-800 flex flex-col shadow-2xl transition-all">
                      <div className="relative h-56">
                        <div className="absolute top-4 left-4 z-10 bg-black/60 px-3 py-1 rounded-md border border-white/10">
                          <span className="text-[10px] font-bold text-white uppercase flex items-center gap-1"><MapPin size={10} className="text-emerald-400" /> {item.location}</span>
                        </div>
                        <img src={item.img} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <h3 className="font-bold text-lg text-white mb-4 leading-snug">{item.title}</h3>
                        <button onClick={() => setSelectedComplaint(item)} className="bg-[#00592E] text-white text-[10px] font-bold px-5 py-2.5 rounded-lg uppercase tracking-widest mt-auto active:scale-95 transition-all">VIEW DETAILS</button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-20 text-gray-500 italic border-2 border-dashed border-gray-800 rounded-3xl font-bold tracking-widest uppercase text-xs">No results found...</div>
                )}
              </div>
            </>
          )}
        </div>

        {/* --- DETAIL OVERLAY --- */}
        {selectedComplaint && (
          <div className="absolute inset-0 z-40 bg-[#08100d] flex flex-col p-8 overflow-y-auto">
            <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
              <h1 className="text-2xl font-black text-white uppercase tracking-widest italic">Report Detail: {selectedComplaint.id}</h1>
              <button onClick={() => setSelectedComplaint(null)}><X size={32} className="text-gray-400 hover:text-white" /></button>
            </div>
            <div className="grid grid-cols-12 gap-10">
              <div className="col-span-7"><img src={selectedComplaint.img} className="w-full rounded-3xl border-4 border-gray-800 shadow-2xl max-h-[550px] object-cover" /></div>
              <div className="col-span-5 space-y-6 bg-[#16221d] p-10 rounded-[40px] border border-gray-800 shadow-inner">
                <DetailItem title="Subject" value={selectedComplaint.title} />
                <DetailItem title="Description" value={selectedComplaint.desc} />
                <DetailItem title="Location" value={selectedComplaint.location} isLocation />
                <div className="pt-8 flex gap-4">
                  <button onClick={() => setAuditModal({ isOpen: true, type: 'Approve', reason: '' })} className="flex-1 bg-emerald-600 py-4 rounded-2xl font-black text-white text-xs uppercase shadow-lg shadow-emerald-900/20 hover:bg-emerald-500 transition-all">Approve</button>
                  <button onClick={() => setAuditModal({ isOpen: true, type: 'Reject', reason: '' })} className="px-8 py-4 border border-gray-700 rounded-2xl font-black text-gray-400 text-xs uppercase hover:bg-red-900/20 hover:text-red-400 transition-all">Reject</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- AUDIT REASON MODAL --- */}
        {auditModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 text-white text-center">
            <div className="bg-[#1a2e26] w-full max-w-md p-8 rounded-[32px] border border-emerald-500/30 shadow-2xl">
              <div className="flex items-center justify-center gap-3 mb-6 text-emerald-400">
                <MessageSquare size={24} />
                <h2 className="text-xl font-bold uppercase tracking-widest">Audit Trail Entry</h2>
              </div>
              <p className="text-gray-400 text-sm mb-4">Explain the reason for <span className={auditModal.type === 'Approve' ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>{auditModal.type}ing</span> this report:</p>
              <textarea
                className="w-full bg-[#0b1410] border border-gray-800 rounded-2xl p-4 text-white text-sm h-32 resize-none outline-none focus:ring-1 ring-emerald-500 mb-2"
                placeholder="Type audit comment here..."
                value={auditModal.reason}
                onChange={(e) => setAuditModal({ ...auditModal, reason: e.target.value })}
              />
              <div className="flex gap-3 mt-4">
                <button onClick={() => setAuditModal({ isOpen: false, type: '', reason: '' })} className="flex-1 font-bold text-xs text-gray-500 uppercase hover:text-gray-300">Cancel</button>
                <button onClick={submitAuditAction} className="flex-[2] bg-emerald-600 py-3 rounded-xl font-bold text-white text-xs uppercase hover:bg-emerald-500 shadow-lg">Confirm & Submit</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <div onClick={() => onClick(label)} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all ${active ? 'bg-emerald-900/40 text-white border border-emerald-500/30 shadow-lg' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
    {icon} <span className="text-sm font-medium flex-1">{label}</span>
  </div>
);

const DetailItem = ({ title, value, isLocation }) => (
  <div className="space-y-1">
    <label className="text-[10px] uppercase font-bold text-emerald-500 tracking-[0.2em] opacity-80">{title}</label>
    <p className="text-white font-medium text-lg leading-snug flex items-center gap-2">{isLocation && <MapPin size={18} className="text-red-500" />} {value}</p>
  </div>
);

export default AuthorityDashboard;