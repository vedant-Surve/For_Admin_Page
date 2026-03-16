import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    LayoutDashboard, Users, Map, AlertTriangle, BarChart3, FileClock,
    LogOut, UserPlus, Trash2, Save, CheckCircle2, Shield, Pencil, Eye,
    Download, ChevronLeft, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

// --- CONSTANTS ---
const DEPARTMENTS = ['Infrastructure', 'Public Safety', 'Environment', 'Healthcare', 'Transport', 'Education'];
const HIERARCHY_LEVELS = ['Municipal', 'Zonal', 'District', 'Regional', 'National'];
const ZONES = ['North Sector', 'Central District', 'South Harbour', 'West Heights', 'Industrial Zone', 'Green Valley'];

const AUTHORITY_ICONS = {
    Infrastructure: '💧',
    'Public Safety': '🛡️',
    Environment: '🌿',
    Healthcare: '➕',
    Transport: '🚌',
    Education: '📚',
};

const EMPTY_FORM = {
    name: '',
    email: '',
    password: '',
    phone: '',
    department: 'Infrastructure',
    level: 'Municipal',
    jurisdictions: [],
    role: 'Government Authority',
};

// --- SUB-COMPONENTS ---

const NavItem = ({ icon, label, active, onClick, badge }) => (
    <div
        onClick={() => onClick(label)}
        className={`flex items-center gap-4 px-4 py-3.5 rounded-xl cursor-pointer transition-all group relative overflow-hidden
            ${active ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-900/50' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
    >
        {active && <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent pointer-events-none" />}
        <span className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>{icon}</span>
        <span className="text-sm font-bold tracking-wide flex-1">{label}</span>
        {badge > 0 && (
            <span className="bg-red-500 text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full shadow-lg">
                {badge}
            </span>
        )}
    </div>
);

const PerformanceBar = ({ value }) => {
    const color = value >= 90 ? 'bg-emerald-500' : value >= 70 ? 'bg-blue-500' : value >= 50 ? 'bg-yellow-500' : 'bg-red-500';
    return (
        <div className="flex items-center gap-3">
            <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full ${color} rounded-full`} style={{ width: `${value}%` }} />
            </div>
            <span className="text-sm font-bold text-white">{value}%</span>
        </div>
    );
};

const StatusBadge = ({ status }) => {
    const styles = {
        Active: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
        'Pending Review': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
        Inactive: 'bg-red-500/20 text-red-400 border-red-500/30',
    };
    return (
        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border tracking-wider ${styles[status] || styles.Inactive}`}>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-current mr-1.5 align-middle" />
            {status}
        </span>
    );
};

// --- MAIN COMPONENT ---
const AdminDashboard = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Overview');

    // --- STATE: AUTHORITIES ---
    const [authorities, setAuthorities] = useState([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [newAuth, setNewAuth] = useState(EMPTY_FORM);
    const [authPage, setAuthPage] = useState(1);
    const AUTH_PER_PAGE = 4;

    // --- STATE: AREAS ---
    const [areaAssignments, setAreaAssignments] = useState({});
    const [isSavingAreas, setIsSavingAreas] = useState(false);

    // --- STATE: ESCALATIONS ---
    const [escalations, setEscalations] = useState([
        { id: 101, title: 'Dangerous Pothole', location: 'Indiranagar, Bangalore', date: '2024-02-18', severity: 'High', description: 'Large pothole causing accidents near metro station.' },
        { id: 102, title: 'Broken Streetlight', location: 'Koramangala 4th Block', date: '2024-02-15', severity: 'Medium', description: 'Streetlight pole leaning dangerously.' },
        { id: 103, title: 'Garbage Dump Overflow', location: 'Whitefield Main Rd', date: '2024-02-10', severity: 'Critical', description: 'Garbage not collected for 2 weeks. Health hazard.' },
    ]);

    // --- MOCK ANALYTICS ---
    const analyticsStats = [
        { label: 'Total Reports', value: 1248, change: '+12%', positive: true },
        { label: 'Resolved Issues', value: 892, change: '+5%', positive: true },
        { label: 'Pending Reports', value: 315, change: '-2%', positive: false },
        { label: 'Escalations', value: escalations.length, change: '+8%', positive: false },
    ];

    const chartBars = [35, 55, 40, 70, 50, 85, 65];

    // --- MOCK SYSTEM LOGS ---
    const systemLogs = [
        { id: 1, type: 'auth', message: 'Admin login successful', time: '2 mins ago' },
        { id: 2, type: 'action', message: 'New authority added: north_zone_auth@gov.in', time: '15 mins ago' },
        { id: 3, type: 'system', message: 'System backup completed successfully', time: '1 hour ago' },
        { id: 4, type: 'error', message: 'Failed login attempt (IP: 192.168.1.5)', time: '2 hours ago' },
        { id: 5, type: 'action', message: 'Area "Indiranagar" assigned to auth_01', time: '3 hours ago' },
    ];

    const logIcon = {
        auth: <Shield size={14} className="text-blue-400" />,
        action: <CheckCircle2 size={14} className="text-emerald-400" />,
        error: <AlertTriangle size={14} className="text-red-400" />,
        system: <FileClock size={14} className="text-purple-400" />,
    };

    // --- INITIAL DATA LOAD ---
    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('users') || '[]');
        const govUsers = stored.filter(u => u.role === 'Government Authority');

        if (govUsers.length === 0) {
            const mockAuthorities = [
                { name: 'Municipal Water Board', email: 'water@gov.in', password: 'pass', phone: '+91-9800001111', department: 'Infrastructure', level: 'Municipal', jurisdictions: ['Central District', 'North Sector'], performance: 94, status: 'Active', role: 'Government Authority' },
                { name: 'Civil Defense Unit', email: 'defense@gov.in', password: 'pass', phone: '+91-9800002222', department: 'Public Safety', level: 'Zonal', jurisdictions: ['West Heights', 'Industrial Zone'], performance: 88, status: 'Active', role: 'Government Authority' },
                { name: 'Environmental Agency', email: 'env@gov.in', password: 'pass', phone: '+91-9800003333', department: 'Environment', level: 'Regional', jurisdictions: ['Green Valley', 'North Sector'], performance: 62, status: 'Pending Review', role: 'Government Authority' },
                { name: 'Health & Hygiene Dept', email: 'health@gov.in', password: 'pass', phone: '+91-9800004444', department: 'Healthcare', level: 'Municipal', jurisdictions: ['South Harbour'], performance: 98, status: 'Active', role: 'Government Authority' },
            ];
            const allUsers = [...stored, ...mockAuthorities];
            localStorage.setItem('users', JSON.stringify(allUsers));
            setAuthorities(mockAuthorities);
        } else {
            setAuthorities(govUsers);
        }

        const savedAreas = JSON.parse(localStorage.getItem('authorityAssignments') || '{}');
        setAreaAssignments(savedAreas);
    }, []);

    // --- HANDLERS ---
    const handleJurisdictionToggle = (zone) => {
        setNewAuth(prev => ({
            ...prev,
            jurisdictions: prev.jurisdictions.includes(zone)
                ? prev.jurisdictions.filter(z => z !== zone)
                : [...prev.jurisdictions, zone],
        }));
    };

    const handleAddAuthority = (e) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.some(u => u.email === newAuth.email)) {
            alert('An account with this email already exists.');
            return;
        }
        const entry = { ...newAuth, performance: 0, status: 'Active' };
        const updated = [...users, entry];
        localStorage.setItem('users', JSON.stringify(updated));
        setAuthorities(updated.filter(u => u.role === 'Government Authority'));
        setNewAuth(EMPTY_FORM);
        setIsFormOpen(false);
    };

    const handleDeleteAuthority = (email) => {
        if (!window.confirm('Remove this authority account? This cannot be undone.')) return;
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const updated = users.filter(u => u.email !== email);
        localStorage.setItem('users', JSON.stringify(updated));
        setAuthorities(updated.filter(u => u.role === 'Government Authority'));
    };

    const handleSaveAreas = () => {
        setIsSavingAreas(true);
        setTimeout(() => {
            localStorage.setItem('authorityAssignments', JSON.stringify(areaAssignments));
            setIsSavingAreas(false);
            alert('Zone assignments saved successfully.');
        }, 800);
    };

    const handleResolveEscalation = (id) => {
        if (window.confirm('Mark this escalation as resolved?')) {
            setEscalations(prev => prev.filter(e => e.id !== id));
        }
    };

    // Pagination helpers
    const totalPages = Math.ceil(authorities.length / AUTH_PER_PAGE);
    const pagedAuthorities = authorities.slice((authPage - 1) * AUTH_PER_PAGE, authPage * AUTH_PER_PAGE);

    // --- RENDER TABS ---
    const renderContent = () => {
        switch (activeTab) {

            // ── OVERVIEW ────────────────────────────────────────────────
            case 'Overview':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {analyticsStats.map((stat, i) => (
                                <div key={i} className="bg-[#16221d] p-6 rounded-2xl border border-white/5 shadow-2xl hover:border-emerald-500/30 transition-all group">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest">{stat.label}</h3>
                                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.positive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                                            {stat.change}
                                        </span>
                                    </div>
                                    <div className="text-4xl font-black text-white group-hover:scale-105 transition-transform origin-left">{stat.value}</div>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="bg-[#16221d] p-8 rounded-3xl border border-white/5 shadow-2xl">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                                    <BarChart3 className="text-emerald-500" /> Resolution Trends
                                </h3>
                                <div className="h-64 flex items-end justify-between gap-4 px-4 bg-[#0b1410] rounded-xl border border-white/5 pt-4">
                                    {chartBars.map((h, i) => (
                                        <div key={i} className="w-full bg-emerald-500/20 rounded-t-lg h-full flex items-end overflow-hidden">
                                            <div className="w-full bg-emerald-500 hover:bg-emerald-400 transition-all duration-500 rounded-t-lg" style={{ height: `${h}%` }} />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-[#16221d] p-8 rounded-3xl border border-white/5 shadow-2xl">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                                    <FileClock className="text-orange-500" /> Recent System Logs
                                </h3>
                                <div className="space-y-4">
                                    {systemLogs.slice(0, 4).map(log => (
                                        <div key={log.id} className="flex items-start gap-4 p-4 bg-[#0b1410] rounded-xl border border-white/5 hover:border-emerald-500/20 transition-colors">
                                            <div className="mt-0.5">{logIcon[log.type]}</div>
                                            <div>
                                                <p className="text-sm text-gray-300">{log.message}</p>
                                                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">{log.time}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                );

            // ── MANAGE AUTHORITIES ──────────────────────────────────────
            case 'Manage Authorities':
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex justify-between items-center">
                            <div>
                                <h2 className="text-2xl font-black text-white">Government Authorities</h2>
                                <p className="text-gray-400 text-sm mt-1">Configure administrative entities and manage geographic service jurisdictions.</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => {
                                        const csv = ['Name,Email,Department,Level,Jurisdictions,Performance,Status',
                                            ...authorities.map(a => `${a.name},${a.email},${a.department},${a.level},"${(a.jurisdictions || []).join('; ')}",${a.performance ?? '-'},${a.status}`)
                                        ].join('\n');
                                        const blob = new Blob([csv], { type: 'text/csv' });
                                        const url = URL.createObjectURL(blob);
                                        const link = document.createElement('a');
                                        link.href = url; link.download = 'authorities.csv'; link.click();
                                    }}
                                    className="flex items-center gap-2 bg-[#16221d] hover:bg-white/10 text-gray-300 px-5 py-2.5 rounded-xl font-bold text-sm border border-white/10 transition-all"
                                >
                                    <Download size={16} /> Export CSV
                                </button>
                                <button
                                    onClick={() => setIsFormOpen(v => !v)}
                                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-emerald-900/40"
                                >
                                    <UserPlus size={16} /> New Authority
                                </button>
                            </div>
                        </div>

                        <div className={`grid gap-8 ${isFormOpen ? 'grid-cols-1 lg:grid-cols-[420px_1fr]' : 'grid-cols-1'}`}>

                            {/* Registration Form */}
                            {isFormOpen && (
                                <form onSubmit={handleAddAuthority} className="bg-[#16221d] p-8 rounded-3xl border border-emerald-500/30 shadow-2xl h-fit space-y-5">
                                    <h3 className="text-sm font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                                        <UserPlus size={16} /> Register New Authority
                                    </h3>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Authority Name</label>
                                        <input type="text" required placeholder="e.g. City Water Management Bureau"
                                            value={newAuth.name} onChange={e => setNewAuth({ ...newAuth, name: e.target.value })}
                                            className="w-full bg-[#0b1410] border border-gray-700 rounded-xl p-3.5 text-white text-sm focus:border-emerald-500 outline-none" />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Department</label>
                                            <select value={newAuth.department} onChange={e => setNewAuth({ ...newAuth, department: e.target.value })}
                                                className="w-full bg-[#0b1410] border border-gray-700 rounded-xl p-3.5 text-white text-sm focus:border-emerald-500 outline-none">
                                                {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                                            </select>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Hierarchy Level</label>
                                            <select value={newAuth.level} onChange={e => setNewAuth({ ...newAuth, level: e.target.value })}
                                                className="w-full bg-[#0b1410] border border-gray-700 rounded-xl p-3.5 text-white text-sm focus:border-emerald-500 outline-none">
                                                {HIERARCHY_LEVELS.map(l => <option key={l}>{l}</option>)}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Contact Email</label>
                                            <input type="email" required placeholder="contact@authority.gov"
                                                value={newAuth.email} onChange={e => setNewAuth({ ...newAuth, email: e.target.value })}
                                                className="w-full bg-[#0b1410] border border-gray-700 rounded-xl p-3.5 text-white text-sm focus:border-emerald-500 outline-none" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Phone Number</label>
                                            <input type="tel" placeholder="+1 (555) 000-0000"
                                                value={newAuth.phone} onChange={e => setNewAuth({ ...newAuth, phone: e.target.value })}
                                                className="w-full bg-[#0b1410] border border-gray-700 rounded-xl p-3.5 text-white text-sm focus:border-emerald-500 outline-none" />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Set Password</label>
                                        <input type="password" required placeholder="Set login password"
                                            value={newAuth.password} onChange={e => setNewAuth({ ...newAuth, password: e.target.value })}
                                            className="w-full bg-[#0b1410] border border-gray-700 rounded-xl p-3.5 text-white text-sm focus:border-emerald-500 outline-none" />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Assign Jurisdictions</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {ZONES.map(zone => (
                                                <label key={zone} className="flex items-center gap-2.5 cursor-pointer group">
                                                    <input type="checkbox" checked={newAuth.jurisdictions.includes(zone)}
                                                        onChange={() => handleJurisdictionToggle(zone)}
                                                        className="w-4 h-4 rounded accent-emerald-500 cursor-pointer" />
                                                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{zone}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-3 pt-2">
                                        <button type="button" onClick={() => { setIsFormOpen(false); setNewAuth(EMPTY_FORM); }}
                                            className="flex-1 py-3 rounded-xl border border-gray-700 text-gray-400 hover:text-white font-bold text-xs uppercase tracking-wider transition-all">
                                            Discard
                                        </button>
                                        <button type="submit"
                                            className="flex-[2] py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-900/40">
                                            Confirm Registration
                                        </button>
                                    </div>
                                </form>
                            )}

                            {/* Active Authorities Table */}
                            <div className="bg-[#16221d] rounded-3xl border border-white/5 shadow-2xl overflow-hidden">
                                <div className="px-8 py-5 border-b border-white/5 flex justify-between items-center">
                                    <div>
                                        <h3 className="font-black text-white">Active Authorities</h3>
                                        <p className="text-xs text-gray-500 mt-0.5">{authorities.length} registered entities</p>
                                    </div>
                                </div>

                                <table className="w-full text-left">
                                    <thead className="bg-[#0b1410]">
                                        <tr>
                                            {['Authority & Dept', 'Jurisdiction', 'Performance', 'Status', 'Actions'].map(h => (
                                                <th key={h} className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {pagedAuthorities.map((auth, i) => (
                                            <tr key={i} className="hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-xl bg-[#0b1410] border border-white/10 flex items-center justify-center text-xl flex-shrink-0">
                                                            {AUTHORITY_ICONS[auth.department] || '🏛️'}
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-white text-sm leading-tight">{auth.name || auth.email}</p>
                                                            <p className="text-[11px] text-gray-500 mt-0.5">{auth.department} · {auth.level}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {(auth.jurisdictions || []).slice(0, 1).map(j => (
                                                            <span key={j} className="bg-white/10 text-gray-300 text-[10px] font-bold px-2.5 py-1 rounded-full">{j}</span>
                                                        ))}
                                                        {(auth.jurisdictions || []).length > 1 && (
                                                            <span className="bg-white/10 text-gray-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                                                                +{auth.jurisdictions.length - 1} more
                                                            </span>
                                                        )}
                                                        {!(auth.jurisdictions || []).length && (
                                                            <span className="text-gray-600 text-xs italic">Unassigned</span>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    {auth.performance !== undefined
                                                        ? <PerformanceBar value={auth.performance} />
                                                        : <span className="text-gray-600 text-xs italic">N/A</span>
                                                    }
                                                </td>
                                                <td className="px-6 py-5">
                                                    <StatusBadge status={auth.status || 'Active'} />
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-2">
                                                        <button className="p-2 rounded-lg text-gray-500 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all" title="Edit">
                                                            <Pencil size={15} />
                                                        </button>
                                                        <button className="p-2 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10 transition-all" title="View">
                                                            <Eye size={15} />
                                                        </button>
                                                        <button onClick={() => handleDeleteAuthority(auth.email)}
                                                            className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all" title="Remove">
                                                            <Trash2 size={15} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {authorities.length === 0 && (
                                            <tr>
                                                <td colSpan="5" className="px-6 py-16 text-center text-gray-500 italic">
                                                    No authorities registered. Click "New Authority" to add one.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>

                                {totalPages > 1 && (
                                    <div className="px-8 py-4 border-t border-white/5 flex justify-between items-center">
                                        <span className="text-xs text-gray-500">
                                            Showing {(authPage - 1) * AUTH_PER_PAGE + 1}–{Math.min(authPage * AUTH_PER_PAGE, authorities.length)} of {authorities.length} entities
                                        </span>
                                        <div className="flex items-center gap-1">
                                            <button onClick={() => setAuthPage(p => Math.max(p - 1, 1))} disabled={authPage === 1}
                                                className="p-2 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 disabled:opacity-30 transition-all">
                                                <ChevronLeft size={16} />
                                            </button>
                                            {Array.from({ length: totalPages }, (_, i) => (
                                                <button key={i} onClick={() => setAuthPage(i + 1)}
                                                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${authPage === i + 1 ? 'bg-emerald-600 text-white' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
                                                    {i + 1}
                                                </button>
                                            ))}
                                            <button onClick={() => setAuthPage(p => Math.min(p + 1, totalPages))} disabled={authPage === totalPages}
                                                className="p-2 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 disabled:opacity-30 transition-all">
                                                <ChevronRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );

            // ── ASSIGN AREAS ───────────────────────────────────────────
            case 'Assign Areas':
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex justify-between items-center bg-[#16221d] p-6 rounded-2xl border border-white/5">
                            <div>
                                <h2 className="text-2xl font-bold text-white">Zone Assignments</h2>
                                <p className="text-gray-400 text-sm">Map authorities to specific operational zones.</p>
                            </div>
                            <button onClick={handleSaveAreas}
                                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider transition-all shadow-lg shadow-emerald-900/40">
                                {isSavingAreas ? 'Saving...' : <><Save size={18} /> Save Changes</>}
                            </button>
                        </div>

                        <div className="grid gap-4">
                            {authorities.map((auth) => (
                                <div key={auth.email} className="bg-[#16221d] p-6 rounded-2xl border border-white/5 flex items-center justify-between hover:border-emerald-500/30 transition-all shadow-lg">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-[#0b1410] p-3 rounded-full border border-white/10 text-xl">
                                            {AUTHORITY_ICONS[auth.department] || '🏛️'}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-white">{auth.name || auth.email}</h3>
                                            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{auth.department}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 w-1/2">
                                        <Map className="text-gray-500" size={20} />
                                        <input type="text" placeholder="Enter zone (e.g. North Sector)"
                                            className="flex-1 bg-[#0b1410] border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-emerald-500 outline-none text-sm"
                                            value={areaAssignments[auth.email] || ''}
                                            onChange={e => setAreaAssignments({ ...areaAssignments, [auth.email]: e.target.value })} />
                                    </div>
                                </div>
                            ))}
                            {authorities.length === 0 && (
                                <div className="text-center text-gray-500 py-10 bg-[#16221d] rounded-2xl border border-dashed border-gray-700">
                                    No authorities found. Register some first!
                                </div>
                            )}
                        </div>
                    </div>
                );

            // ── MONITOR ESCALATIONS ────────────────────────────────────
            case 'Monitor Escalations':
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-red-900/20 border border-red-500/30 p-6 rounded-2xl flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <div className="bg-red-500/20 p-3 rounded-full">
                                    <AlertTriangle className="text-red-500" size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white">Escalated Reports</h2>
                                    <p className="text-red-300 font-medium">Critical issues requiring immediate administrative intervention.</p>
                                </div>
                            </div>
                            <div className="text-3xl font-black text-white">{escalations.length}</div>
                        </div>

                        <div className="grid gap-6">
                            {escalations.map(esc => (
                                <div key={esc.id} className="bg-[#16221d] p-8 rounded-3xl border border-l-4 border-l-red-500 border-white/5 shadow-2xl relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-32 bg-red-500/5 rounded-full blur-3xl -z-10 group-hover:bg-red-500/10 transition-colors" />
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="bg-red-500 text-white text-[10px] font-black uppercase px-2 py-1 rounded tracking-widest">
                                                    {esc.severity} PRIORITY
                                                </span>
                                                <span className="text-gray-500 text-xs font-bold uppercase tracking-wider">{esc.date}</span>
                                            </div>
                                            <h3 className="text-2xl font-bold text-white mb-2">{esc.title}</h3>
                                            <p className="text-gray-400 max-w-2xl mb-6 leading-relaxed">{esc.description}</p>
                                            <div className="flex items-center gap-2 text-sm text-gray-300 font-medium bg-[#0b1410] px-4 py-2 rounded-lg w-fit border border-white/5">
                                                <Map size={16} className="text-emerald-500" /> {esc.location}
                                            </div>
                                        </div>
                                        <button onClick={() => handleResolveEscalation(esc.id)}
                                            className="bg-[#0b1410] hover:bg-emerald-500 hover:text-white text-emerald-400 border border-emerald-500/30 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2">
                                            <CheckCircle2 size={18} /> Mark Resolved
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {escalations.length === 0 && (
                                <div className="text-center py-20 bg-[#16221d] rounded-3xl border border-dashed border-gray-700">
                                    <CheckCircle2 size={64} className="text-emerald-500 mx-auto mb-6 opacity-20" />
                                    <h3 className="text-xl font-bold text-gray-500">All Clear!</h3>
                                    <p className="text-gray-600">No overdue escalations at the moment.</p>
                                </div>
                            )}
                        </div>
                    </div>
                );

            // ── SYSTEM LOGS ────────────────────────────────────────────
            case 'System Logs':
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-[#16221d] rounded-2xl border border-white/5 overflow-hidden shadow-2xl">
                            <div className="p-6 border-b border-gray-800 bg-[#0b1410] flex justify-between items-center">
                                <h2 className="font-bold text-white uppercase tracking-widest">System Activity Log</h2>
                                <span className="flex items-center gap-2 text-[10px] font-bold text-emerald-400 uppercase bg-emerald-900/20 px-3 py-1 rounded-full border border-emerald-500/20 animate-pulse">
                                    <div className="w-2 h-2 bg-emerald-500 rounded-full" /> Live
                                </span>
                            </div>
                            <div className="divide-y divide-gray-800 font-mono text-sm">
                                {systemLogs.map(log => (
                                    <div key={log.id} className="grid grid-cols-12 gap-4 p-5 hover:bg-white/5 transition-colors items-center group">
                                        <div className="col-span-2 text-gray-500 text-xs">{log.time}</div>
                                        <div className="col-span-1 flex justify-center">{logIcon[log.type]}</div>
                                        <div className="col-span-9 text-gray-300 group-hover:text-white transition-colors">{log.message}</div>
                                    </div>
                                ))}
                                <div className="p-4 text-center text-xs text-gray-600 uppercase font-bold tracking-widest hover:text-emerald-500 cursor-pointer transition-colors">
                                    Load Older Logs
                                </div>
                            </div>
                        </div>
                    </div>
                );

            default: return null;
        }
    };

    // --- MAIN LAYOUT ---
    return (
        <div className="flex h-screen bg-[#0b1410] overflow-hidden font-sans text-gray-200">

            {/* Sidebar */}
            <aside className="w-72 bg-[#08100d] border-r border-gray-800 flex flex-col shrink-0 z-20 shadow-2xl">
                <div className="h-24 flex items-center px-8 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors" onClick={() => navigate('/')}>
                    <div>
                        <h1 className="text-2xl font-black text-white tracking-[0.1em] uppercase">CIVICLENS</h1>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em] mt-1 pl-1">Admin Portal</p>
                    </div>
                </div>

                <nav className="flex-1 space-y-2 p-6 overflow-y-auto">
                    <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active={activeTab === 'Overview'} onClick={setActiveTab} />
                    <div className="pt-6 pb-2 pl-4 text-[10px] font-black text-gray-600 uppercase tracking-widest">Management</div>
                    <NavItem icon={<Users size={20} />} label="Manage Authorities" active={activeTab === 'Manage Authorities'} onClick={setActiveTab} />
                    <NavItem icon={<Map size={20} />} label="Assign Areas" active={activeTab === 'Assign Areas'} onClick={setActiveTab} />
                    <div className="pt-6 pb-2 pl-4 text-[10px] font-black text-gray-600 uppercase tracking-widest">Monitoring</div>
                    <NavItem icon={<AlertTriangle size={20} className="text-red-400" />} label="Monitor Escalations" active={activeTab === 'Monitor Escalations'} onClick={setActiveTab} badge={escalations.length} />
                    <NavItem icon={<FileClock size={20} />} label="System Logs" active={activeTab === 'System Logs'} onClick={setActiveTab} />
                </nav>

                <div className="p-6 border-t border-gray-800 bg-[#060c09]">
                    <div className="flex items-center gap-4 mb-6 px-2">
                        <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-white shadow-lg border-2 border-emerald-400">A</div>
                        <div>
                            <p className="text-sm font-bold text-white">System Admin</p>
                            <p className="text-xs text-emerald-500">Online</p>
                        </div>
                    </div>
                    <button onClick={() => { logout(); navigate('/'); }}
                        className="w-full flex items-center justify-center gap-3 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-500 py-3 rounded-xl font-bold uppercase text-xs tracking-widest transition-all border border-red-500/20">
                        <LogOut size={16} /> Logout System
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#0b1410] relative">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

                <header className="px-10 py-8 flex justify-between items-end border-b border-white/5 bg-[#0b1410]/80 backdrop-blur-md sticky top-0 z-10">
                    <div>
                        <h2 className="text-3xl font-black text-white uppercase tracking-tight">{activeTab}</h2>
                        <p className="text-gray-500 font-medium">Welcome back, Administrator.</p>
                    </div>
                    <div className="bg-[#16221d] px-4 py-2 rounded-lg border border-white/10 text-xs font-bold text-gray-400 uppercase tracking-widest">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-10 pb-20 relative z-0">
                    {renderContent()}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
