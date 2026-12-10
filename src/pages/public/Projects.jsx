import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FaArrowRight, FaProjectDiagram, FaSearch } from 'react-icons/fa';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Pagination from '../../components/ui/Pagination';
import EmptyState from '../../components/ui/EmptyState';
import Loader from '../../components/ui/Loader';
import Reveal from '../../components/ui/Reveal';

const Projects = () => {
    const { projects, loading } = useApp();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const projectsPerPage = 6;

    const categories = ['all', 'website', 'app', 'dashboard'];

    const filteredProjects = (projects || [])
        .filter((project) => {
            const matchesCategory =
                selectedCategory === 'all' ||
                project.category?.toLowerCase() === selectedCategory.toLowerCase();
            const matchesSearch =
                project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                project.description.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        })
        .sort((a, b) => b.id - a.id);

    const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
    const indexOfLastProject = currentPage * projectsPerPage;
    const indexOfFirstProject = indexOfLastProject - projectsPerPage;
    const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);

    const handleCategoryChange = (category) => {
        setSelectedCategory(category);
        setCurrentPage(1);
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-obsidian flex items-center justify-center">
                <Loader text="Loading Portfolio..." />
            </div>
        );
    }

    return (
        <div className="bg-obsidian text-slate-100">
            <PageHeader
                badge="PORTFOLIO // CASE STUDIES"
                title="Our Portfolio"
                subtitle="Explore our recent digital launches, web applications, and custom engineering work"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Projects' },
                ]}
            />

            <section className="section-padding">
                <div className="container-custom">
                    {/* Filter & Search Bar */}
                    <div className="mb-12 flex flex-col lg:flex-row items-center justify-between gap-6 p-4 rounded-2xl glass-panel">
                        <div className="flex flex-wrap gap-2 justify-center">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => handleCategoryChange(category)}
                                    className={`px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-all ${
                                        selectedCategory === category
                                            ? 'bg-gradient-to-r from-cyber-cyan to-cyber-indigo text-obsidian font-bold shadow-glow-cyan'
                                            : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:text-white hover:border-cyber-cyan/40'
                                    }`}
                                >
                                    {category}
                                    {category !== 'all' && 's'}
                                </button>
                            ))}
                        </div>

                        <div className="relative w-full lg:w-80">
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
                            <input
                                type="text"
                                placeholder="Search projects..."
                                value={searchTerm}
                                onChange={handleSearchChange}
                                className="input-field pl-11 py-2.5 text-sm"
                            />
                        </div>
                    </div>

                    {/* Projects Grid */}
                    {currentProjects.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-12">
                                {currentProjects.map((project, idx) => (
                                    <Reveal key={project.id} delay={idx * 0.05}>
                                        <Card padding={false} className="group h-full flex flex-col">
                                            <div className="relative aspect-video overflow-hidden border-b border-white/10">
                                                <img
                                                    src={
                                                        project.image ||
                                                        'https://via.placeholder.com/600x400?text=Project'
                                                    }
                                                    alt={project.title}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-70" />
                                                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-obsidian/80 backdrop-blur-md border border-cyber-cyan/40 font-mono text-[11px] uppercase text-cyber-cyan">
                                                    {project.category}
                                                </span>
                                            </div>

                                            <div className="p-6 flex-1 flex flex-col justify-between">
                                                <div>
                                                    <h3 className="text-xl font-heading font-bold text-white mb-2.5 group-hover:text-cyber-cyan transition-colors">
                                                        {project.title}
                                                    </h3>
                                                    <p className="text-slate-400 text-sm mb-5 line-clamp-2">
                                                        {project.description}
                                                    </p>
                                                    <div className="flex flex-wrap gap-2 mb-5">
                                                        {(project.techStack || [])
                                                            .slice(0, 3)
                                                            .map((tech, index) => (
                                                                <span
                                                                    key={index}
                                                                    className="px-2.5 py-1 bg-white/[0.05] border border-white/10 rounded-lg font-mono text-[11px] text-slate-300"
                                                                >
                                                                    {tech}
                                                                </span>
                                                            ))}
                                                    </div>
                                                </div>

                                                <Link
                                                    to={`/projects/${project.id}`}
                                                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyber-cyan hover:text-white transition-colors"
                                                >
                                                    <span>View Details</span>
                                                    <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                                                </Link>
                                            </div>
                                        </Card>
                                    </Reveal>
                                ))}
                            </div>

                            {totalPages > 1 && (
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    onPageChange={setCurrentPage}
                                />
                            )}
                        </>
                    ) : (
                        <EmptyState
                            title="No Projects Found"
                            description={
                                searchTerm
                                    ? `No projects match your search "${searchTerm}".`
                                    : 'No projects found in this category.'
                            }
                            actionLabel="Clear Filters"
                            onAction={() => {
                                setSearchTerm('');
                                setSelectedCategory('all');
                            }}
                            icon={FaProjectDiagram}
                        />
                    )}
                </div>
            </section>
        </div>
    );
};

export default Projects;
