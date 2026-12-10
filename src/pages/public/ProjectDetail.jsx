import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FaExternalLinkAlt, FaGithub, FaArrowRight } from 'react-icons/fa';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const ProjectDetail = () => {
    const { id } = useParams();
    const { projects } = useApp();

    const project = projects.find((p) => p.id === parseInt(id));

    if (!project) {
        return (
            <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
                <Card className="text-center max-w-md">
                    <h2 className="text-2xl font-heading font-bold text-white mb-3">
                        Project Not Found
                    </h2>
                    <Link to="/projects">
                        <Button variant="primary">Back to Projects</Button>
                    </Link>
                </Card>
            </div>
        );
    }

    const relatedProjects = projects
        .filter((p) => p.category === project.category && p.id !== project.id)
        .slice(0, 3);

    const techList = Array.isArray(project.techStack)
        ? project.techStack
        : typeof project.techStack === 'string'
        ? project.techStack.split(',')
        : [];

    return (
        <div className="bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100">
            <PageHeader
                badge={project.category?.toUpperCase()}
                title={project.title}
                subtitle={`Case Study // ${project.category}`}
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Projects', path: '/projects' },
                    { name: project.title },
                ]}
            />

            <section className="section-padding">
                <div className="container-custom">
                    <div className="max-w-5xl mx-auto">
                        {/* Hero Showcase Image */}
                        <div className="rgb-border rounded-3xl overflow-hidden bg-obsidian-300 p-2 mb-12 shadow-glow-rgb">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-auto rounded-2xl object-cover"
                            />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                            {/* Main Content */}
                            <div className="lg:col-span-2 space-y-8">
                                <div>
                                    <h2 className="text-3xl font-heading font-bold text-zinc-950 dark:text-white mb-4">
                                        Project Overview
                                    </h2>
                                    <p className="text-zinc-600 dark:text-zinc-300 text-base md:text-lg leading-relaxed">
                                        {project.description}
                                    </p>
                                </div>

                                {project.challenge && (
                                    <div className="p-6 rounded-2xl glass-panel">
                                        <h3 className="text-2xl font-heading font-bold text-white mb-3">
                                            The Challenge
                                        </h3>
                                        <p className="text-slate-300 text-base leading-relaxed">
                                            {project.challenge}
                                        </p>
                                    </div>
                                )}

                                <div className="flex flex-wrap gap-4 pt-2">
                                    {project.liveLink && (
                                        <a
                                            href={project.liveLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <Button variant="primary" icon={<FaExternalLinkAlt />}>
                                                View Live Site
                                            </Button>
                                        </a>
                                    )}
                                    {project.githubLink && (
                                        <a
                                            href={project.githubLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <Button variant="glass" icon={<FaGithub />}>
                                                View Code
                                            </Button>
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="lg:col-span-1 space-y-6">
                                <Card hover={false}>
                                    <h4 className="font-mono text-xs uppercase tracking-widest text-cyber-cyan mb-5">
                                        Specifications
                                    </h4>
                                    <div className="space-y-5">
                                        <div>
                                            <p className="text-xs font-mono text-slate-500 mb-1">
                                                CATEGORY
                                            </p>
                                            <p className="font-semibold capitalize text-white">
                                                {project.category}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs font-mono text-slate-500 mb-2.5">
                                                TECH STACK
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {techList.map((tech, index) => (
                                                    <span
                                                        key={index}
                                                        className="px-3 py-1 bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan rounded-lg font-mono text-xs"
                                                    >
                                                        {tech.trim()}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </Card>

                                <Card variant="rgb" hover={false}>
                                    <h4 className="font-heading font-bold text-lg text-white mb-2">
                                        Build Something Similar?
                                    </h4>
                                    <p className="text-slate-400 text-sm mb-5">
                                        Let's design and deploy a tailored solution for your team.
                                    </p>
                                    <Link to="/contact" className="block">
                                        <Button variant="primary" className="w-full">
                                            Get a Quote
                                        </Button>
                                    </Link>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Projects */}
            {relatedProjects.length > 0 && (
                <section className="section-padding bg-obsidian-400/60 border-t border-white/10">
                    <div className="container-custom">
                        <h2 className="text-3xl font-heading font-bold text-center text-white mb-12">
                            More {project.category} Deployments
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                            {relatedProjects.map((relatedProject) => (
                                <Card key={relatedProject.id} padding={false} className="group">
                                    <div className="aspect-video overflow-hidden border-b border-white/10">
                                        <img
                                            src={relatedProject.image}
                                            alt={relatedProject.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h4 className="font-heading font-bold text-white mb-2">
                                            {relatedProject.title}
                                        </h4>
                                        <p className="text-slate-400 text-sm mb-4">
                                            {relatedProject.description.slice(0, 85)}...
                                        </p>
                                        <Link
                                            to={`/projects/${relatedProject.id}`}
                                            className="font-mono text-xs uppercase tracking-wider text-cyber-cyan hover:text-white inline-flex items-center gap-2"
                                        >
                                            <span>View Project</span>
                                            <FaArrowRight />
                                        </Link>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default ProjectDetail;
