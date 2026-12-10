import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    FaStar,
    FaArrowRight,
    FaCheckCircle,
    FaProjectDiagram,
    FaQuoteLeft,
    FaBolt,
    FaShieldAlt,
    FaRocket,
} from 'react-icons/fa';
import * as Icons from 'react-icons/fa';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import FAQ from '../../components/FAQ';
import AmbientBackground from '../../components/ui/AmbientBackground';
import Reveal from '../../components/ui/Reveal';
import { useApp } from '../../context/AppContext';
import { SEO } from '../../hooks/useSEO';
import { seoKeywords } from '../../utils/seo-keywords';
import {
    generateBreadcrumbSchema,
    generateAggregateRatingSchema,
} from '../../utils/schema-generator';
import EmptyState from '../../components/ui/EmptyState';

const TechAutoSlider = lazy(() => import('../../components/ui/TechAutoSlider'));

const Home = () => {
    const { projects, services, testimonials, technologies } = useApp();

    const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
    const activeTestimonials = testimonials.filter((t) => t.active).slice(0, 3);
    const activeTechnologies = technologies.filter((t) => t.active);

    const staticTechnologies = [
        { id: 't1', name: 'React', icon: 'SiReact', color: '#61DAFB', active: true },
        { id: 't2', name: 'Next.js', icon: 'SiNextdotjs', color: '#00F0FF', active: true },
        { id: 't3', name: 'Node.js', icon: 'SiNodedotjs', color: '#00FF9D', active: true },
        { id: 't4', name: 'TypeScript', icon: 'SiTypescript', color: '#3178C6', active: true },
        { id: 't5', name: 'Tailwind CSS', icon: 'SiTailwindcss', color: '#06B6D4', active: true },
        { id: 't6', name: 'MongoDB', icon: 'SiMongodb', color: '#47A248', active: true },
        { id: 't7', name: 'JavaScript', icon: 'SiJavascript', color: '#F7DF1E', active: true },
        { id: 't8', name: 'Express', icon: 'SiExpress', color: '#A855F7', active: true },
        { id: 't9', name: 'HTML5', icon: 'SiHtml5', color: '#E34F26', active: true },
        { id: 't10', name: 'CSS3', icon: 'SiCss3', color: '#1572B6', active: true },
        { id: 't11', name: 'Vite', icon: 'SiVite', color: '#646CFF', active: true },
        { id: 't12', name: 'Figma', icon: 'SiFigma', color: '#FF2E93', active: true },
        { id: 't13', name: 'Python', icon: 'SiPython', color: '#3776AB', active: true },
        { id: 't14', name: 'Django', icon: 'SiDjango', color: '#00FF9D', active: true },
        { id: 't15', name: 'PostgreSQL', icon: 'SiPostgresql', color: '#4169E1', active: true },
        { id: 't16', name: 'SQL', icon: 'FaDatabase', color: '#00F0FF', active: true },
    ];

    const faqs = [
        {
            question: 'What services does Digital Core offer?',
            answer: 'Digital Core offers comprehensive digital solutions including custom web development, mobile app development (iOS & Android), e-commerce solutions, UI/UX design, digital marketing, SEO services, and cloud deployment. We specialize in modern technologies like React, Node.js, and Django to provide end-to-end engineering for ambitious businesses.',
        },
        {
            question: 'How much does web development cost in India?',
            answer: 'Web development costs vary based on project complexity, features, and timeline. At Digital Core, we offer flexible pricing packages starting from affordable rates for startups to enterprise-grade systems. Contact us for a free consultation and custom quote.',
        },
        {
            question: 'How long does it take to build a website?',
            answer: 'A typical website takes 2–8 weeks depending on complexity. High-impact landing sites take 2–3 weeks, while custom web applications and platforms take 6–12 weeks with transparent weekly milestones.',
        },
        {
            question: 'Do you provide SEO services?',
            answer: 'Yes! Digital Core delivers technical SEO, structured Schema.org data, Core Web Vitals optimization, keyword strategy, and ongoing performance monitoring to help you rank and convert.',
        },
        {
            question: 'Do you offer support after website launch?',
            answer: 'Absolutely! We provide dedicated maintenance and support packages including security patches, uptime monitoring, feature upgrades, and priority engineering assistance.',
        },
    ];

    const accentPods = [
        'from-cyber-cyan/20 to-cyber-indigo/20 border-cyber-cyan/30 text-cyber-cyan',
        'from-cyber-violet/20 to-cyber-magenta/20 border-cyber-violet/30 text-cyber-violet',
        'from-cyber-mint/20 to-cyber-cyan/20 border-cyber-mint/30 text-cyber-mint',
    ];

    return (
        <div className="bg-obsidian text-slate-100">
            <SEO
                title="Best Web Development & Digital Marketing Agency India | Digital Core"
                description="Digital Core offers top-notch web development, app development, and UI/UX design services. Transform your digital presence with our expert services."
                keywords={seoKeywords.getHomePageKeywords()}
                structuredData={[
                    generateBreadcrumbSchema([{ name: 'Home', path: '/' }]),
                    generateAggregateRatingSchema(activeTestimonials),
                    {
                        '@context': 'https://schema.org',
                        '@type': 'ProfessionalService',
                        name: 'Digital Core',
                        image: 'https://digitalcore.co.in/logo.png',
                        description:
                            'Professional web development agency specializing in React, Node.js, and modern web technologies.',
                        address: {
                            '@type': 'PostalAddress',
                            addressLocality: 'India',
                            addressRegion: 'India',
                            postalCode: '20.5937, 78.9629',
                            addressCountry: 'IN',
                        },
                        priceRange: '$$',
                    },
                ]}
            />

            {/* ================= HERO SECTION ================= */}
            <section className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 overflow-hidden">
                <AmbientBackground variant="hero" />

                <div className="container-custom relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                        {/* Left Column */}
                        <motion.div
                            initial={{ opacity: 0, y: 28 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            className="lg:col-span-7 space-y-8"
                        >
                            <div className="cyber-badge">
                                <span className="w-2 h-2 rounded-full bg-cyber-cyan shadow-glow-cyan animate-pulse" />
                                <span>NEXT-GEN DIGITAL ENGINEERING // 2026</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-heading font-bold leading-[1.08] tracking-tight">
                                Building{' '}
                                <span className="text-rgb-gradient">Futuristic Digital</span>{' '}
                                Experiences That Scale
                            </h1>

                            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-xl leading-relaxed">
                                We engineer high-velocity web platforms, intelligent applications,
                                and precision UI/UX systems designed to captivate users and
                                accelerate business growth.
                            </p>

                            <div className="flex flex-wrap gap-4 pt-2">
                                <Link to="/contact">
                                    <Button
                                        variant="rgb"
                                        size="lg"
                                        icon={<FaArrowRight className="text-cyber-cyan" />}
                                        iconPosition="right"
                                    >
                                        Start Your Project
                                    </Button>
                                </Link>
                                <Link to="/projects">
                                    <Button variant="glass" size="lg">
                                        Explore Our Work
                                    </Button>
                                </Link>
                            </div>

                            {/* Telemetry Metrics Strip */}
                            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-8 border-t border-white/10 max-w-lg">
                                <div>
                                    <p className="font-mono text-2xl sm:text-3xl font-bold text-white">
                                        50<span className="text-cyber-cyan">+</span>
                                    </p>
                                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                                        Projects Shipped
                                    </p>
                                </div>
                                <div>
                                    <p className="font-mono text-2xl sm:text-3xl font-bold text-white">
                                        30<span className="text-cyber-violet">+</span>
                                    </p>
                                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                                        Global Clients
                                    </p>
                                </div>
                                <div>
                                    <p className="font-mono text-2xl sm:text-3xl font-bold text-white">
                                        5.0<span className="text-cyber-magenta">★</span>
                                    </p>
                                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                                        Client Rating
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column — Interactive Futuristic Glass HUD */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.94, y: 24 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                            className="lg:col-span-5 relative hidden lg:block"
                        >
                            {/* Outer RGB Halo */}
                            <div className="absolute -inset-6 bg-gradient-to-tr from-cyber-cyan/20 via-cyber-violet/20 to-cyber-magenta/20 rounded-3xl blur-3xl opacity-70 animate-pulse-glow" />

                            <div className="relative rgb-border bg-obsidian-300/90 backdrop-blur-2xl rounded-3xl p-4 shadow-glow-rgb">
                                {/* Top Window Chrome */}
                                <div className="flex items-center justify-between px-3 pb-3 mb-3 border-b border-white/10">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-cyber-mint/80" />
                                    </div>
                                    <span className="font-mono text-[11px] text-slate-400">
                                        digitalcore.studio // live
                                    </span>
                                </div>

                                <div className="relative rounded-2xl overflow-hidden border border-white/10">
                                    <img
                                        src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80"
                                        alt="DigitalCore Futuristic Platform Interface"
                                        className="w-full h-72 object-cover brightness-90 contrast-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                                        <div className="px-3 py-1.5 rounded-lg bg-obsidian/80 backdrop-blur-md border border-cyber-cyan/30 font-mono text-xs text-cyber-cyan">
                                            ⚡ 99.9% Core Web Vitals
                                        </div>
                                        <div className="px-3 py-1.5 rounded-lg bg-obsidian/80 backdrop-blur-md border border-cyber-mint/30 font-mono text-xs text-cyber-mint">
                                            ● DEPLOYED
                                        </div>
                                    </div>
                                </div>

                                {/* Mini HUD Telemetry Grid */}
                                <div className="grid grid-cols-3 gap-3 mt-4">
                                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                                        <FaBolt className="text-cyber-cyan text-sm mb-1.5" />
                                        <p className="font-mono text-xs font-bold text-white">Fast</p>
                                        <p className="text-[11px] text-slate-400">Sub-second</p>
                                    </div>
                                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                                        <FaShieldAlt className="text-cyber-violet text-sm mb-1.5" />
                                        <p className="font-mono text-xs font-bold text-white">Secure</p>
                                        <p className="text-[11px] text-slate-400">Enterprise</p>
                                    </div>
                                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                                        <FaRocket className="text-cyber-magenta text-sm mb-1.5" />
                                        <p className="font-mono text-xs font-bold text-white">Scalable</p>
                                        <p className="text-[11px] text-slate-400">Cloud-ready</p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Verification Pill */}
                            <div className="absolute -bottom-5 -left-6 glass-panel rounded-2xl px-4 py-3 flex items-center gap-3 animate-float">
                                <div className="w-10 h-10 rounded-xl bg-cyber-mint/15 border border-cyber-mint/30 flex items-center justify-center text-cyber-mint">
                                    <FaCheckCircle />
                                </div>
                                <div>
                                    <p className="text-sm font-heading font-bold text-white">
                                        On-Time Delivery
                                    </p>
                                    <p className="font-mono text-[11px] text-slate-400">
                                        100% Milestone Tracked
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                <div className="absolute bottom-0 inset-x-0 rgb-divider" />
            </section>

            {/* ================= TECHNOLOGIES MARQUEE ================= */}
            <section className="py-16 relative overflow-hidden bg-obsidian-400/70 border-b border-white/5">
                <div className="container-custom text-center mb-6">
                    <span className="cyber-badge mb-3">TECH STACK // ARCHITECTURE</span>
                    <h2 className="text-2xl md:text-3xl font-heading font-bold text-white">
                        Engineered With Modern Technologies
                    </h2>
                </div>

                <Suspense
                    fallback={
                        <div className="h-40 flex items-center justify-center">
                            <div className="animate-pulse bg-white/5 h-24 w-3/4 rounded-2xl" />
                        </div>
                    }
                >
                    <TechAutoSlider
                        technologies={
                            activeTechnologies.length > 0 ? activeTechnologies : staticTechnologies
                        }
                    />
                </Suspense>
            </section>

            {/* ================= SERVICES BENTO GRID ================= */}
            <section className="section-padding relative">
                <div className="container-custom">
                    <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                        <div className="max-w-2xl">
                            <span className="cyber-badge mb-4">CAPABILITIES // SERVICES</span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold">
                                Precision-Crafted{' '}
                                <span className="text-rgb-gradient">Digital Solutions</span>
                            </h2>
                            <p className="text-slate-400 mt-4 text-base md:text-lg">
                                End-to-end engineering, design, and growth systems built for speed,
                                resilience, and conversion.
                            </p>
                        </div>
                        <Link to="/services">
                            <Button variant="glass" icon={<FaArrowRight />} iconPosition="right">
                                All Services
                            </Button>
                        </Link>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.slice(0, 6).map((service, idx) => {
                            const IconComponent = Icons[service.icon] || Icons.FaCode;
                            const podStyle = accentPods[idx % accentPods.length];
                            const isFeaturedBento = idx === 0;

                            return (
                                <Reveal
                                    key={service.id}
                                    delay={idx * 0.06}
                                    className={isFeaturedBento ? 'lg:col-span-2' : ''}
                                >
                                    <Card
                                        variant={isFeaturedBento ? 'rgb' : 'bento'}
                                        className="h-full group"
                                    >
                                        <div className="flex flex-col h-full justify-between">
                                            <div>
                                                <div className="flex items-center justify-between mb-6">
                                                    <div
                                                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br border flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110 ${podStyle}`}
                                                    >
                                                        <IconComponent />
                                                    </div>
                                                    <span className="font-mono text-xs text-slate-500">
                                                        0{idx + 1}
                                                    </span>
                                                </div>

                                                <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-3 group-hover:text-cyber-cyan transition-colors">
                                                    {service.title}
                                                </h3>
                                                <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-6">
                                                    {service.description}
                                                </p>
                                            </div>

                                            <Link
                                                to={`/services/${service.id}`}
                                                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyber-cyan hover:text-white transition-colors"
                                            >
                                                <span>Explore Capability</span>
                                                <FaArrowRight className="transition-transform duration-200 group-hover:translate-x-1.5" />
                                            </Link>
                                        </div>
                                    </Card>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ================= FEATURED PROJECTS ================= */}
            <section className="section-padding relative bg-obsidian-400/60 border-y border-white/10">
                <div className="container-custom">
                    <Reveal className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-14">
                        <div className="max-w-xl">
                            <span className="cyber-badge mb-4">PORTFOLIO // CASE STUDIES</span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold">
                                Featured <span className="text-rgb-gradient">Deployments</span>
                            </h2>
                        </div>
                        <Link to="/projects">
                            <Button variant="outline" icon={<FaArrowRight />} iconPosition="right">
                                View All Projects
                            </Button>
                        </Link>
                    </Reveal>

                    {featuredProjects.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                            {featuredProjects.map((project, idx) => (
                                <Reveal key={project.id} delay={idx * 0.08}>
                                    <Card padding={false} className="group h-full flex flex-col">
                                        <div className="relative aspect-video overflow-hidden border-b border-white/10">
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent opacity-80" />
                                            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-obsidian/80 backdrop-blur-md border border-cyber-cyan/40 font-mono text-[11px] uppercase tracking-wider text-cyber-cyan">
                                                {project.category}
                                            </span>
                                        </div>
                                        <div className="p-6 flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="text-xl font-heading font-bold text-white mb-2 group-hover:text-cyber-cyan transition-colors">
                                                    {project.title}
                                                </h3>
                                                <p className="text-slate-400 text-sm leading-relaxed mb-5 line-clamp-2">
                                                    {project.description}
                                                </p>
                                            </div>
                                            <Link
                                                to={`/projects/${project.id}`}
                                                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyber-cyan hover:text-white transition-colors"
                                            >
                                                <span>View Case Study</span>
                                                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                                            </Link>
                                        </div>
                                    </Card>
                                </Reveal>
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            title="No Projects Yet"
                            description="We are currently compiling our latest deployments. Check back soon!"
                            icon={FaProjectDiagram}
                        />
                    )}
                </div>
            </section>

            {/* ================= TESTIMONIALS ================= */}
            <section className="section-padding relative">
                <div className="container-custom">
                    <Reveal className="text-center max-w-2xl mx-auto mb-14">
                        <span className="cyber-badge mb-4">TESTIMONIALS // CLIENT FEEDBACK</span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold">
                            Trusted By <span className="text-rgb-gradient">Forward-Thinking</span>{' '}
                            Teams
                        </h2>
                    </Reveal>

                    {activeTestimonials.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                            {activeTestimonials.map((testimonial, idx) => (
                                <Reveal key={testimonial.id} delay={idx * 0.08}>
                                    <Card className="h-full flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center justify-between mb-5">
                                                <div className="w-11 h-11 rounded-xl bg-cyber-violet/15 border border-cyber-violet/30 flex items-center justify-center text-cyber-violet">
                                                    <FaQuoteLeft />
                                                </div>
                                                <div className="flex items-center gap-1 text-cyber-amber text-xs">
                                                    {[...Array(5)].map((_, i) => (
                                                        <FaStar key={i} />
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
                                                "{testimonial.content}"
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3.5 pt-4 border-t border-white/10">
                                            <img
                                                src={
                                                    testimonial.avatar ||
                                                    'https://via.placeholder.com/100?text=DC'
                                                }
                                                alt={testimonial.name}
                                                className="w-11 h-11 rounded-full object-cover border border-cyber-cyan/40"
                                            />
                                            <div>
                                                <h4 className="font-heading font-bold text-white text-sm">
                                                    {testimonial.name}
                                                </h4>
                                                <p className="font-mono text-xs text-slate-400">
                                                    {testimonial.position}, {testimonial.company}
                                                </p>
                                            </div>
                                        </div>
                                    </Card>
                                </Reveal>
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            title="No Testimonials Yet"
                            description="Be the first to share your experience with DigitalCore!"
                            icon={FaStar}
                        />
                    )}
                </div>
            </section>

            {/* ================= RGB CTA BANNER ================= */}
            <section className="py-12 md:py-16">
                <div className="container-custom">
                    <Reveal>
                        <div className="relative rgb-border rounded-3xl bg-obsidian-300/90 backdrop-blur-2xl p-8 md:p-12 overflow-hidden shadow-glow-rgb">
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-cyber-cyan/20 blur-[100px]"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-cyber-magenta/20 blur-[100px]"
                            />

                            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                                <div className="lg:col-span-2 space-y-3">
                                    <span className="cyber-badge">LAUNCH READY</span>
                                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white">
                                        Have an ambitious project in mind?
                                    </h2>
                                    <p className="text-slate-300 text-sm md:text-base max-w-xl">
                                        Websites, SaaS platforms, startups, or complete redesigns —
                                        let's architect your next scalable digital product.
                                    </p>
                                </div>

                                <div className="flex lg:justify-end">
                                    <Link to="/contact">
                                        <Button
                                            variant="primary"
                                            size="lg"
                                            icon={<FaArrowRight />}
                                            iconPosition="right"
                                        >
                                            Get Free Consultation
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* ================= FAQ SECTION ================= */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
                            <span className="cyber-badge">FAQ // TRANSPARENCY</span>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
                                Questions clients ask before launching
                            </h2>
                            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                                Clear timelines, transparent pricing, and long-term engineering
                                support. Here are the essentials.
                            </p>
                            <div className="pt-2">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyber-cyan hover:text-white transition-colors"
                                >
                                    <span>Talk to us directly</span>
                                    <FaArrowRight />
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-8">
                            <FAQ faqs={faqs} title="" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
