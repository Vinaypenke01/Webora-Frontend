import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import * as Icons from 'react-icons/fa';
import { FaArrowRight } from 'react-icons/fa';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Reveal from '../../components/ui/Reveal';
import { SEO } from '../../hooks/useSEO';
import { seoKeywords } from '../../utils/seo-keywords';
import { generateBreadcrumbSchema, generateServiceSchema } from '../../utils/schema-generator';

const Services = () => {
    const { services } = useApp();
    const activeServices = (services || []).filter((s) => s.active);

    const structuredData = [
        {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: activeServices.map((service, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: {
                    ...generateServiceSchema(service),
                    url: `https://digitalcore.co.in/services/${service.id}`,
                },
            })),
        },
        generateBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/services' },
        ]),
    ];

    const iconThemes = [
        'from-cyber-cyan/20 to-cyber-indigo/20 border-cyber-cyan/30 text-cyber-cyan',
        'from-cyber-violet/20 to-cyber-magenta/20 border-cyber-violet/30 text-cyber-violet',
        'from-cyber-mint/20 to-cyber-cyan/20 border-cyber-mint/30 text-cyber-mint',
    ];

    return (
        <div className="bg-obsidian text-slate-100">
            <SEO
                title="Professional Web Development & Digital Marketing Services India | Top Solutions 2026"
                description="Explore Digital Core's comprehensive digital services: custom web development, mobile app development, e-commerce solutions, UI/UX design, SEO services, and cloud deployment."
                keywords={seoKeywords.getServicesPageKeywords()}
                canonicalUrl="https://digitalcore.co.in/services"
                structuredData={structuredData}
            />
            <PageHeader
                badge="CAPABILITIES // FULL STACK"
                title="Our Services"
                subtitle="Next-generation web development, cloud architecture, and digital engineering tailored to your growth"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Services' },
                ]}
            />

            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                        {activeServices.map((service, idx) => {
                            const IconComponent = Icons[service.icon] || Icons.FaCode;
                            const theme = iconThemes[idx % iconThemes.length];

                            return (
                                <Reveal key={service.id} delay={idx * 0.05}>
                                    <Card
                                        variant={idx === 0 ? 'rgb' : 'bento'}
                                        className="h-full group flex flex-col justify-between"
                                    >
                                        <div>
                                            <div className="flex items-center justify-between mb-6">
                                                <div
                                                    className={`w-14 h-14 bg-gradient-to-br border rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110 ${theme}`}
                                                >
                                                    <IconComponent />
                                                </div>
                                                <span className="font-mono text-xs text-slate-500">
                                                    {String(idx + 1).padStart(2, '0')}
                                                </span>
                                            </div>

                                            <h3 className="text-2xl font-heading font-bold text-white mb-3 group-hover:text-cyber-cyan transition-colors">
                                                {service.title}
                                            </h3>
                                            <p className="text-slate-400 text-sm md:text-base mb-6 leading-relaxed">
                                                {service.shortDescription}
                                            </p>

                                            <ul className="space-y-2.5 mb-7">
                                                {service.benefits?.slice(0, 3).map((benefit, index) => (
                                                    <li
                                                        key={index}
                                                        className="flex items-start gap-2.5 text-sm text-slate-300"
                                                    >
                                                        <Icons.FaCheckCircle className="text-cyber-mint mt-1 shrink-0 text-xs" />
                                                        <span>{benefit}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <Link
                                            to={`/services/${service.id}`}
                                            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyber-cyan hover:text-white transition-colors"
                                        >
                                            <span>Explore Service</span>
                                            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                                        </Link>
                                    </Card>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="pb-20">
                <div className="container-custom">
                    <div className="rgb-border rounded-3xl bg-obsidian-300/90 backdrop-blur-2xl p-10 md:p-14 text-center shadow-glow-rgb">
                        <span className="cyber-badge mb-4">CUSTOM ARCHITECTURE</span>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                            Not Sure Which Service You Need?
                        </h2>
                        <p className="text-slate-300 text-base md:text-lg mb-8 max-w-2xl mx-auto">
                            Let's discuss your roadmap and engineer the exact solution your business needs.
                        </p>
                        <Link to="/contact">
                            <Button
                                variant="primary"
                                size="lg"
                                icon={<FaArrowRight />}
                                iconPosition="right"
                            >
                                Contact Us Today
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
