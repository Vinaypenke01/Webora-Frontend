import { useState } from 'react';
import { Outlet, NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    FaHome,
    FaProjectDiagram,
    FaCog,
    FaBlog,
    FaEnvelope,
    FaSignOutAlt,
    FaTools,
    FaDollarSign,
    FaCode,
    FaStar,
    FaFileSignature,
    FaBars,
    FaTimes,
    FaExternalLinkAlt,
} from 'react-icons/fa';
import logo from '../assets/logo.png';

const AdminLayout = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/admin/login');
    };

    const menuItems = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: FaHome },
        { name: 'Projects', path: '/admin/projects', icon: FaProjectDiagram },
        { name: 'Services', path: '/admin/services', icon: FaTools },
        { name: 'Blogs', path: '/admin/blogs', icon: FaBlog },
        { name: 'Messages', path: '/admin/messages', icon: FaEnvelope },
        { name: 'Pricing', path: '/admin/pricing', icon: FaDollarSign },
        { name: 'Technologies', path: '/admin/technologies', icon: FaCode },
        { name: 'Testimonials', path: '/admin/testimonials', icon: FaStar },
        { name: 'Consents', path: '/admin/consents', icon: FaFileSignature },
        { name: 'Settings', path: '/admin/settings', icon: FaCog },
    ];

    const sidebarContent = (
        <>
            <div className="p-6 flex-1 overflow-y-auto">
                <div className="flex items-center justify-between mb-8">
                    <Link to="/admin/dashboard" className="flex items-center gap-3">
                        <img
                            src={logo}
                            alt="Digital Core"
                            className="h-11 w-auto object-contain brightness-110"
                        />
                    </Link>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden w-9 h-9 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-slate-300"
                        aria-label="Close sidebar"
                    >
                        <FaTimes />
                    </button>
                </div>

                <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500 px-3 mb-3">
                    Command Modules
                </p>

                <nav className="space-y-1.5">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                                    isActive
                                        ? 'bg-gradient-to-r from-cyber-cyan/20 via-cyber-indigo/20 to-cyber-violet/15 text-white border border-cyber-cyan/40 shadow-glow-cyan'
                                        : 'text-slate-400 hover:bg-white/[0.05] hover:text-white border border-transparent'
                                }`
                            }
                        >
                            <item.icon className="text-base shrink-0 text-cyber-cyan" />
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="p-5 border-t border-white/10 bg-white/[0.02] flex-shrink-0 space-y-3">
                <div className="px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Operator
                    </p>
                    <p className="font-semibold text-sm text-white truncate">
                        {user?.name || user?.username || 'Admin'}
                    </p>
                </div>
                <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2.5 w-full px-4 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500/25 hover:text-white transition-all text-sm font-semibold"
                >
                    <FaSignOutAlt />
                    <span>Disconnect</span>
                </button>
            </div>
        </>
    );

    return (
        <div className="h-screen flex bg-obsidian text-slate-100 overflow-hidden">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex w-64 bg-obsidian-400/95 border-r border-white/10 flex-shrink-0 flex-col">
                {sidebarContent}
            </aside>

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden flex">
                    <div
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <aside className="relative w-72 max-w-[85vw] bg-obsidian-400 border-r border-white/10 flex flex-col z-10">
                        {sidebarContent}
                    </aside>
                </div>
            )}

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Top Command Header */}
                <header className="bg-obsidian-300/80 backdrop-blur-xl border-b border-white/10 px-5 sm:px-8 py-4 flex items-center justify-between gap-4 flex-shrink-0">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-white"
                            aria-label="Open menu"
                        >
                            <FaBars />
                        </button>
                        <div>
                            <h2 className="text-lg sm:text-xl font-heading font-bold text-white">
                                Command Center
                            </h2>
                            <p className="font-mono text-[11px] text-slate-400 hidden sm:block">
                                DIGITALCORE // SYSTEM CONSOLE
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 font-mono text-xs text-cyber-mint">
                            <span className="w-2 h-2 rounded-full bg-cyber-mint animate-pulse" />
                            ONLINE
                        </span>
                        <Link
                            to="/"
                            target="_blank"
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-mono text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-all"
                        >
                            <span>Live Site</span>
                            <FaExternalLinkAlt className="text-[10px]" />
                        </Link>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-5 sm:p-8 overflow-y-auto bg-obsidian bg-cyber-grid">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
