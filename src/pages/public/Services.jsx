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
import finrouteErpImg from '../../assets/creatives/finroute-erp.jpg';
import finrouteCollectImg from '../../assets/creatives/finroute-collect.jpg';
import prestigeRealtyImg from '../../assets/creatives/prestige-realty.jpg';
import krishnaVihariImg from '../../assets/creatives/krishna-vihari.jpg';
import tossataleImg from '../../assets/creatives/tossatale.jpg';
import vinayPortfolioImg from '../../assets/creatives/vinay-portfolio.jpg';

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

    const serviceVisuals = [
        finrouteErpImg,
        finrouteCollectImg,
        prestigeRealtyImg,
        krishnaVihariImg,
        tossataleImg,
        vinayPortfolioImg,
    ];

    return (
        <div className="bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100">
            <SEO
                title="Professional Web Development & Digital Marketing Services India | Top Solutions 2026"
                description="Explore Digital Core's comprehensive digital services: custom web development, mobile app development, e-commerce solutions, UI/UX design, SEO services, and cloud deployment."
                keywords={seoKeywords.getServicesPageKeywords()}
                canonicalUrl="https://digitalcore.co.in/services"
                structuredData={structuredData}
            />
            <PageHeader
                badge="Capabilities"
                title="Our Services"
                subtitle="Full-stack web development, product design, and cloud architecture engineered for growth."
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

                            const serviceVisuals = [
        finrouteErpImg,
        finrouteCollectImg,
        prestigeRealtyImg,
        krishnaVihariImg,
        tossataleImg,
        vinayPortfolioImg,
    ];

    return (
                                <Reveal key={service.id} delay={idx * 0.05}>
                                    <Card
                                        variant={idx === 0 ? 'rgb' : 'bento'}
                                        className="h-full group flex flex-col justify-between"
                                    >
                                        <div>
                                            <div className="mb-5 rounded-xl overflow-hidden border border-zinc-200/80 dark:border-white/10 aspect-[16/9] bg-zinc-100 dark:bg-zinc-950">
                                                <img
                                                    src={serviceVisuals[idx % serviceVisuals.length]}
                                                    alt={service.title}
                                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                                />
                                            </div>
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="w-12 h-12 bg-brand-50 dark:bg-brand-500/15 border border-brand-200 dark:border-brand-400/25 rounded-xl flex items-center justify-center text-brand-600 dark:text-brand-400 text-xl transition-transform duration-300 group-hover:scale-105">
                                                    <IconComponent />
                                                </div>
                                                <span className="font-mono text-xs text-zinc-400">
                                                    {String(idx + 1).padStart(2, '0')}
                                                </span>
                                            </div>

                                            <h3 className="text-xl md:text-2xl font-heading font-bold text-zinc-950 dark:text-white mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                                {service.title}
                                            </h3>
                                            <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base mb-6 leading-relaxed">
                                                {service.shortDescription}
                                            </p>

                                            <ul className="space-y-2.5 mb-7">
                                                {service.benefits?.slice(0, 3).map((benefit, index) => (
                                                    <li
                                                        key={index}
                                                        className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                                                    >
                                                        <Icons.FaCheckCircle className="text-emerald-600 dark:text-emerald-400 mt-1 shrink-0 text-xs" />
                                                        <span>{benefit}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <Link
                                            to={`/services/${service.id}`}
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                                        >
                                            <span>Explore Service</span>
                                            <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                                        </Link>
                                    </Card>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="pb-20">
                <div className="container-custom">
                    <div className="rounded-3xl bg-zinc-950 dark:bg-zinc-900 border border-zinc-800 dark:border-white/15 p-10 md:p-14 text-center shadow-elevated">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                            Not Sure Which Service You Need?
                        </h2>
                        <p className="text-zinc-400 text-base md:text-lg mb-8 max-w-2xl mx-auto">
                            Let's discuss your roadmap and design the exact solution your business needs.
                        </p>
                        <Link to="/contact">
                            <Button
                                variant="rgb"
                                size="lg"
                                icon={<FaArrowRight className="text-xs" />}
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
