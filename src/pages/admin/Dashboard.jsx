import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FaProjectDiagram, FaEnvelope, FaBlog, FaChartLine, FaArrowRight } from 'react-icons/fa';
import Card from '../../components/ui/Card';

const Dashboard = () => {
    const { projects, blogs, messages } = useApp();

    const unreadMessages = messages.filter((m) => !m.read).length;

    const stats = [
        {
            title: 'Total Projects',
            value: projects.length,
            icon: FaProjectDiagram,
            accent: 'from-cyber-cyan/25 to-cyber-indigo/25 border-cyber-cyan/40 text-cyber-cyan',
            link: '/admin/projects',
        },
        {
            title: 'Blog Articles',
            value: blogs.length,
            icon: FaBlog,
            accent: 'from-cyber-violet/25 to-cyber-magenta/25 border-cyber-violet/40 text-cyber-violet',
            link: '/admin/blogs',
        },
        {
            title: 'Unread Messages',
            value: unreadMessages,
            icon: FaEnvelope,
            accent: 'from-cyber-mint/25 to-cyber-cyan/25 border-cyber-mint/40 text-cyber-mint',
            link: '/admin/messages',
        },
        {
            title: 'Total Inquiries',
            value: messages.length,
            icon: FaChartLine,
            accent: 'from-cyber-magenta/25 to-cyber-violet/25 border-cyber-magenta/40 text-cyber-magenta',
            link: '/admin/messages',
        },
    ];

    const recentMessages = messages.slice(-5).reverse();

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <span className="cyber-badge mb-2">TELEMETRY // OVERVIEW</span>
                    <h1 className="text-3xl font-heading font-bold text-white">
                        Dashboard Overview
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">
                        Real-time snapshot of your projects, journal, and client inquiries.
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {stats.map((stat, index) => (
                    <Link key={index} to={stat.link} className="block group">
                        <Card variant={index === 0 ? 'rgb' : 'bento'} className="h-full">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-2">
                                        {stat.title}
                                    </p>
                                    <p className="font-mono text-3xl font-bold text-white">
                                        {stat.value}
                                    </p>
                                </div>
                                <div
                                    className={`w-14 h-14 bg-gradient-to-br border rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${stat.accent}`}
                                >
                                    <stat.icon className="text-2xl" />
                                </div>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
                {/* Recent Messages */}
                <Card hover={false}>
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                        <h3 className="text-xl font-heading font-bold text-white">
                            Recent Messages
                        </h3>
                        <Link
                            to="/admin/messages"
                            className="font-mono text-xs text-cyber-cyan hover:text-white inline-flex items-center gap-1.5"
                        >
                            <span>View All</span>
                            <FaArrowRight className="text-[10px]" />
                        </Link>
                    </div>

                    {recentMessages.length > 0 ? (
                        <div className="space-y-3">
                            {recentMessages.map((message) => (
                                <div
                                    key={message.id}
                                    className={`p-4 rounded-xl border transition-colors ${
                                        message.read
                                            ? 'bg-white/[0.02] border-white/10'
                                            : 'bg-cyber-cyan/10 border-cyber-cyan/30'
                                    }`}
                                >
                                    <div className="flex items-start justify-between gap-3 mb-1.5">
                                        <div>
                                            <p className="font-semibold text-white text-sm">
                                                {message.name}
                                            </p>
                                            <p className="font-mono text-xs text-slate-400">
                                                {message.email}
                                            </p>
                                        </div>
                                        {!message.read && (
                                            <span className="px-2.5 py-0.5 bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan font-mono text-[10px] uppercase rounded-full">
                                                New
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-slate-300 line-clamp-2">
                                        {message.message}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-slate-500 py-8 font-mono text-sm">
                            No messages yet
                        </p>
                    )}
                </Card>

                {/* Recent Projects */}
                <Card hover={false}>
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                        <h3 className="text-xl font-heading font-bold text-white">
                            Recent Projects
                        </h3>
                        <Link
                            to="/admin/projects"
                            className="font-mono text-xs text-cyber-cyan hover:text-white inline-flex items-center gap-1.5"
                        >
                            <span>Manage</span>
                            <FaArrowRight className="text-[10px]" />
                        </Link>
                    </div>

                    {projects.length > 0 ? (
                        <div className="space-y-3">
                            {projects
                                .slice(-5)
                                .reverse()
                                .map((project) => (
                                    <div
                                        key={project.id}
                                        className="flex items-center gap-4 p-3.5 bg-white/[0.03] border border-white/10 rounded-xl"
                                    >
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-14 h-14 rounded-xl object-cover border border-white/10"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-white text-sm truncate">
                                                {project.title}
                                            </p>
                                            <p className="font-mono text-xs text-slate-400 capitalize">
                                                {project.category}
                                            </p>
                                        </div>
                                        {project.featured && (
                                            <span className="px-2.5 py-1 bg-cyber-violet/20 border border-cyber-violet/40 text-cyber-violet font-mono text-[10px] uppercase rounded-full">
                                                Featured
                                            </span>
                                        )}
                                    </div>
                                ))}
                        </div>
                    ) : (
                        <p className="text-center text-slate-500 py-8 font-mono text-sm">
                            No projects yet
                        </p>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
