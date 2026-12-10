import PageHeader from '../../components/ui/PageHeader';
import { useApp } from '../../context/AppContext';
import { FaCheckCircle, FaRocket, FaEye } from 'react-icons/fa';
import Card from '../../components/ui/Card';
import Reveal from '../../components/ui/Reveal';
import { SEO } from '../../hooks/useSEO';
import studioCraftImg from '../../assets/creatives/finroute-collect.jpg';
import prestigeRealtyImg from '../../assets/creatives/prestige-realty.jpg';
import krishnaVihariImg from '../../assets/creatives/krishna-vihari.jpg';

const About = () => {
    const { settings, teamMembers } = useApp();

    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        mainEntity: {
            '@type': 'Organization',
            name: 'Digital Core',
            description:
                'Professional digital agency providing web development, mobile apps, and digital marketing services',
            foundingDate: '2020',
            url: 'https://digitalcore.co.in',
        },
    };

    const expertise = [
        'Frontend Engineering',
        'Backend Architecture',
        'UI/UX Systems',
        'Responsive Design',
        'E-commerce Platforms',
        'REST & GraphQL APIs',
        'Database Design',
        'Cloud Deployment',
        'Technical SEO',
        'Performance Tuning',
        'Security Hardening',
        'Agile Delivery',
    ];

    return (
        <div className="bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100">
            <SEO
                title="About Digital Core - Leading Digital Agency | Our Story & Team"
                description="Learn about Digital Core's mission to empower businesses with innovative digital solutions."
                keywords="about Digital Core, digital agency team, web development company, our story"
                canonicalUrl="https://digitalcore.co.in/about"
                structuredData={structuredData}
            />
            <PageHeader
                badge="About Us"
                title="About Digital Core"
                subtitle="Designers and engineers dedicated to building enduring digital products."
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'About Us' },
                ]}
            />

            {/* Story + Visual */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                        <Reveal className="lg:col-span-6 space-y-5">
                            <span className="cyber-badge">Our Story</span>
                            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-zinc-950 dark:text-white">
                                Built for Craft, Speed & Lasting Partnerships
                            </h2>
                            <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
                                {settings.about?.story ||
                                    'Founded in 2020, Digital Core helps ambitious brands establish and scale their digital presence by combining product design taste with dependable full-stack engineering.'}
                            </p>
                            <p className="text-zinc-600 dark:text-zinc-400 text-base leading-relaxed">
                                We partner closely with founders and product teams to transform
                                complex ideas into clean, fast, maintainable software.
                            </p>
                        </Reveal>

                        <Reveal delay={0.1} className="lg:col-span-6 space-y-4">
                            <div className="rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 shadow-elevated bg-white dark:bg-zinc-900 p-2.5">
                                <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-100 dark:border-white/10 mb-2">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                                    </div>
                                    <span className="font-mono text-[11px] text-zinc-400">
                                        finroute.in // studio craft
                                    </span>
                                </div>
                                <img
                                    src={studioCraftImg}
                                    alt="FinRoute Collect 2.0 — Crafted by DigitalCore"
                                    className="w-full h-auto rounded-2xl object-cover"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 shadow-soft bg-white dark:bg-zinc-900 p-1.5 group">
                                    <img
                                        src={prestigeRealtyImg}
                                        alt="Prestige Luxury Real Estate"
                                        className="w-full aspect-[16/9] object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 shadow-soft bg-white dark:bg-zinc-900 p-1.5 group">
                                    <img
                                        src={krishnaVihariImg}
                                        alt="Krishna Vihari Arts"
                                        className="w-full aspect-[16/9] object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="pb-20">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                        <Card variant="rgb">
                            <div className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-500/15 border border-brand-200 dark:border-brand-400/25 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-5">
                                <FaRocket />
                            </div>
                            <h3 className="text-2xl font-heading font-bold text-zinc-950 dark:text-white mb-3">
                                Our Mission
                            </h3>
                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                {settings.about?.mission ||
                                    'To empower businesses with thoughtful web solutions that accelerate growth and elevate user experience.'}
                            </p>
                        </Card>

                        <Card>
                            <div className="w-11 h-11 rounded-xl bg-secondary-50 dark:bg-secondary-500/15 border border-secondary-200 dark:border-secondary-400/25 flex items-center justify-center text-secondary-600 dark:text-secondary-400 mb-5">
                                <FaEye />
                            </div>
                            <h3 className="text-2xl font-heading font-bold text-zinc-950 dark:text-white mb-3">
                                Our Vision
                            </h3>
                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                {settings.about?.vision ||
                                    'To be a premier digital engineering studio recognized for editorial design craft and technical excellence.'}
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section-padding bg-zinc-100/70 dark:bg-zinc-950/70 border-y border-zinc-200/80 dark:border-white/10">
                <div className="container-custom">
                    <div className="text-center mb-14">
                        <span className="cyber-badge mb-4">Our Team</span>
                        <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-zinc-950 dark:text-white mb-3">
                            Meet the People Behind the Work
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                        {teamMembers.map((member, idx) => (
                            <Reveal key={member.id} delay={idx * 0.07}>
                                <Card className="text-center h-full">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-zinc-200 dark:border-white/15"
                                    />
                                    <h3 className="text-xl font-heading font-bold text-zinc-950 dark:text-white mb-1">
                                        {member.name}
                                    </h3>
                                    <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mb-3">
                                        {member.role}
                                    </p>
                                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-5 leading-relaxed">
                                        {member.bio}
                                    </p>

                                    <div className="flex flex-wrap gap-2 justify-center">
                                        {member.skills.map((skill, index) => (
                                            <span
                                                key={index}
                                                className="px-2.5 py-1 bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/10 rounded-lg text-xs text-zinc-700 dark:text-zinc-300"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </Card>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Expertise */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <span className="cyber-badge mb-4">Expertise</span>
                        <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-zinc-950 dark:text-white">
                            Core Capabilities
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
                        {expertise.map((skill, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-white/10"
                            >
                                <FaCheckCircle className="text-emerald-600 dark:text-emerald-400 shrink-0 text-sm" />
                                <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                                    {skill}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
