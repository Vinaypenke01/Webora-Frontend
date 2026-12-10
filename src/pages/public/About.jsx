import PageHeader from '../../components/ui/PageHeader';
import { useApp } from '../../context/AppContext';
import { FaCheckCircle, FaRocket, FaEye } from 'react-icons/fa';
import Card from '../../components/ui/Card';
import Reveal from '../../components/ui/Reveal';
import { SEO } from '../../hooks/useSEO';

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
        <div className="bg-obsidian text-slate-100">
            <SEO
                title="About Digital Core - Leading Digital Agency | Our Story & Team"
                description="Learn about Digital Core's mission to empower businesses with innovative digital solutions. Meet our expert team of developers and designers."
                keywords="about Digital Core, digital agency team, web development company, our story, company mission, expert developers"
                canonicalUrl="https://digitalcore.co.in/about"
                structuredData={structuredData}
            />
            <PageHeader
                badge="ABOUT // DIGITAL CORE"
                title="About Digital Core"
                subtitle="The engineers, designers, and strategists building futuristic digital products"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'About Us' },
                ]}
            />

            {/* Story */}
            <section className="section-padding">
                <div className="container-custom">
                    <Reveal className="max-w-4xl mx-auto">
                        <Card variant="bento" hover={false} className="p-8 md:p-12">
                            <span className="cyber-badge mb-4">OUR STORY</span>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                                Built for Speed, Precision & Long-Term Impact
                            </h2>
                            <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-5">
                                {settings.about?.story ||
                                    'Founded in 2020, Digital Core has been helping businesses establish and scale their digital presence. We combine deep engineering rigor with bold creative design to deliver standout platforms.'}
                            </p>
                            <p className="text-slate-400 text-base md:text-lg leading-relaxed">
                                Our passion for modern web engineering and client outcomes drives
                                every decision we make. We partner closely with founders and teams
                                to turn ambitious roadmaps into reliable production software.
                            </p>
                        </Card>
                    </Reveal>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="pb-20">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-5xl mx-auto">
                        <Reveal>
                            <Card variant="rgb" className="h-full">
                                <div className="w-12 h-12 rounded-xl bg-cyber-cyan/15 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan mb-5">
                                    <FaRocket className="text-xl" />
                                </div>
                                <h3 className="text-2xl font-heading font-bold text-white mb-3">
                                    Our Mission
                                </h3>
                                <p className="text-slate-300 text-base leading-relaxed">
                                    {settings.about?.mission ||
                                        'To empower businesses with innovative web solutions that accelerate growth and set new standards in user experience.'}
                                </p>
                            </Card>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <Card variant="bento" className="h-full">
                                <div className="w-12 h-12 rounded-xl bg-cyber-violet/15 border border-cyber-violet/30 flex items-center justify-center text-cyber-violet mb-5">
                                    <FaEye className="text-xl" />
                                </div>
                                <h3 className="text-2xl font-heading font-bold text-white mb-3">
                                    Our Vision
                                </h3>
                                <p className="text-slate-300 text-base leading-relaxed">
                                    {settings.about?.vision ||
                                        'To be the premier digital engineering studio recognized for futuristic craft, technical excellence, and measurable client success.'}
                                </p>
                            </Card>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section-padding bg-obsidian-400/60 border-y border-white/10">
                <div className="container-custom">
                    <div className="text-center mb-14">
                        <span className="cyber-badge mb-4">CREW // LEADERSHIP</span>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-3">
                            Meet Our <span className="text-rgb-gradient">Team</span>
                        </h2>
                        <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
                            Multidisciplinary engineers and designers dedicated to shipping excellence.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                        {teamMembers.map((member, idx) => (
                            <Reveal key={member.id} delay={idx * 0.08}>
                                <Card className="text-center h-full">
                                    <div className="relative w-28 h-28 mx-auto mb-5">
                                        <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-cyber-cyan via-cyber-violet to-cyber-magenta opacity-70 blur-sm" />
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="relative w-28 h-28 rounded-full object-cover border-2 border-obsidian"
                                        />
                                    </div>
                                    <h3 className="text-xl font-heading font-bold text-white mb-1">
                                        {member.name}
                                    </h3>
                                    <p className="font-mono text-xs uppercase tracking-wider text-cyber-cyan mb-3">
                                        {member.role}
                                    </p>
                                    <p className="text-slate-400 text-sm mb-5 leading-relaxed">
                                        {member.bio}
                                    </p>

                                    <div className="flex flex-wrap gap-2 justify-center">
                                        {member.skills.map((skill, index) => (
                                            <span
                                                key={index}
                                                className="px-2.5 py-1 bg-white/[0.05] border border-white/10 rounded-lg font-mono text-[11px] text-slate-300"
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

            {/* Skills & Expertise */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <span className="cyber-badge mb-4">CORE COMPETENCIES</span>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-3">
                            Our Expertise
                        </h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            We master the modern stack that powers high-velocity web products.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
                        {expertise.map((skill, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyber-cyan/40 transition-colors"
                            >
                                <FaCheckCircle className="text-cyber-mint shrink-0 text-sm" />
                                <span className="text-sm text-slate-200 font-medium">{skill}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
