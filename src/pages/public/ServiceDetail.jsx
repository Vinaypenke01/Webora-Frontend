import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import * as Icons from 'react-icons/fa';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const ServiceDetail = () => {
    const { id } = useParams();
    const { services, projects } = useApp();

    const service = services.find((s) => s.id === parseInt(id));

    if (!service) {
        return (
            <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
                <Card className="text-center max-w-md">
                    <h2 className="text-2xl font-heading font-bold text-white mb-3">
                        Service Not Found
                    </h2>
                    <p className="text-slate-400 mb-6">
                        The capability you're looking for doesn't exist or has moved.
                    </p>
                    <Link to="/services">
                        <Button variant="primary">Back to Services</Button>
                    </Link>
                </Card>
            </div>
        );
    }

    const IconComponent = Icons[service.icon] || Icons.FaCode;
    const relatedProjects = projects
        .filter((p) =>
            p.description.toLowerCase().includes(service.title.toLowerCase().split(' ')[0])
        )
        .slice(0, 3);

    return (
        <div className="bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100">
            <PageHeader
                badge="SERVICE SPECIFICATION"
                title={service.title}
                subtitle={service.shortDescription}
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Services', path: '/services' },
                    { name: service.title },
                ]}
            />

            <section className="section-padding">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto space-y-12">
                        {/* Overview */}
                        <Card variant="bento" hover={false}>
                            <div className="flex flex-col sm:flex-row items-start gap-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-cyber-cyan/20 to-cyber-violet/20 border border-cyber-cyan/40 rounded-2xl flex items-center justify-center shrink-0 shadow-glow-cyan">
                                    <IconComponent className="text-3xl text-cyber-cyan" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-heading font-bold text-zinc-950 dark:text-white mb-3">
                                        Overview
                                    </h2>
                                    <p className="text-zinc-600 dark:text-zinc-300 text-base md:text-lg leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            </div>
                        </Card>

                        {/* Benefits */}
                        <div>
                            <h3 className="text-2xl md:text-3xl font-heading font-bold text-zinc-950 dark:text-white mb-6">
                                What You Get
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {service.benefits?.map((benefit, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10"
                                    >
                                        <Icons.FaCheckCircle className="text-emerald-600 dark:text-emerald-400 mt-1 shrink-0" />
                                        <span className="text-zinc-700 dark:text-zinc-200 text-sm md:text-base">
                                            {benefit}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Process */}
                        {service.process && (
                            <div>
                                <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-6">
                                    Execution Blueprint
                                </h3>
                                <div className="space-y-4">
                                    {service.process.map((step, index) => (
                                        <Card key={index} hover={false} className="p-5">
                                            <div className="flex items-start gap-5">
                                                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyber-cyan to-cyber-indigo text-obsidian font-mono font-bold flex items-center justify-center shrink-0 shadow-glow-cyan">
                                                    {String(index + 1).padStart(2, '0')}
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-heading font-bold text-lg text-white mb-1.5">
                                                        {step.step}
                                                    </h4>
                                                    <p className="text-slate-400 text-sm md:text-base">
                                                        {step.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* CTA */}
                        <div className="rgb-border rounded-3xl bg-obsidian-300/90 p-8 md:p-10 text-center shadow-glow-rgb">
                            <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-3">
                                Ready to Get Started?
                            </h3>
                            <p className="text-slate-300 mb-6 max-w-xl mx-auto">
                                Let's discuss how we can architect {service.title.toLowerCase()} for
                                your team.
                            </p>
                            <Link to="/contact">
                                <Button variant="primary" size="lg">
                                    Request a Quote
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Projects */}
            {relatedProjects.length > 0 && (
                <section className="section-padding bg-obsidian-400/60 border-t border-white/10">
                    <div className="container-custom">
                        <h2 className="text-3xl font-heading font-bold text-center text-white mb-12">
                            Related Deployments
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                            {relatedProjects.map((project) => (
                                <Card key={project.id} padding={false} className="group">
                                    <div className="aspect-video overflow-hidden border-b border-white/10">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h4 className="font-heading font-bold text-white mb-2">
                                            {project.title}
                                        </h4>
                                        <p className="text-slate-400 text-sm mb-4">
                                            {project.description.slice(0, 100)}...
                                        </p>
                                        <Link
                                            to={`/projects/${project.id}`}
                                            className="font-mono text-xs uppercase tracking-wider text-cyber-cyan hover:text-white inline-flex items-center gap-2"
                                        >
                                            View Project <Icons.FaArrowRight className="text-xs" />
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

export default ServiceDetail;
