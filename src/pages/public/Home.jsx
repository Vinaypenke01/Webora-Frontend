import { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaStar,
    FaArrowRight,
    FaCheckCircle,
    FaQuoteLeft,
    FaBolt,
    FaShieldAlt,
    FaLayerGroup,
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

import finrouteCollectImg from '../../assets/creatives/finroute-collect.jpg';
import finrouteErpImg from '../../assets/creatives/finroute-erp.jpg';
import tossataleImg from '../../assets/creatives/tossatale.jpg';
import krishnaVihariImg from '../../assets/creatives/krishna-vihari.jpg';
import prestigeRealtyImg from '../../assets/creatives/prestige-realty.jpg';
import vinayPortfolioImg from '../../assets/creatives/vinay-portfolio.jpg';

const TechAutoSlider = lazy(() => import('../../components/ui/TechAutoSlider'));

const Home = () => {
    const { projects, services, testimonials, technologies } = useApp();
    const [activeShowcaseIdx, setActiveShowcaseIdx] = useState(0);

    const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
    const activeTestimonials = testimonials.filter((t) => t.active).slice(0, 3);
    const activeTechnologies = technologies.filter((t) => t.active);

    const staticTechnologies = [
        { id: 't1', name: 'React', icon: 'SiReact', color: '#0EA5E9', active: true },
        { id: 't2', name: 'Next.js', icon: 'SiNextdotjs', color: '#000000', active: true },
        { id: 't3', name: 'Node.js', icon: 'SiNodedotjs', color: '#16A34A', active: true },
        { id: 't4', name: 'TypeScript', icon: 'SiTypescript', color: '#2563EB', active: true },
        { id: 't5', name: 'Tailwind CSS', icon: 'SiTailwindcss', color: '#06B6D4', active: true },
        { id: 't6', name: 'MongoDB', icon: 'SiMongodb', color: '#16A34A', active: true },
        { id: 't7', name: 'JavaScript', icon: 'SiJavascript', color: '#CA8A04', active: true },
        { id: 't8', name: 'Express', icon: 'SiExpress', color: '#000000', active: true },
        { id: 't9', name: 'Vite', icon: 'SiVite', color: '#4F46E5', active: true },
        { id: 't10', name: 'Figma', icon: 'SiFigma', color: '#E11D48', active: true },
        { id: 't11', name: 'Python', icon: 'SiPython', color: '#2563EB', active: true },
        { id: 't12', name: 'Django', icon: 'SiDjango', color: '#092E20', active: true },
        { id: 't13', name: 'PostgreSQL', icon: 'SiPostgresql', color: '#2563EB', active: true },
    ];

    const signatureShowcase = [
        {
            id: 'showcase-1',
            title: 'FinRoute Collect 2.0',
            url: 'collect.finroute.in',
            category: 'Mobile & Fintech SaaS',
            description:
                'Offline-first weekly collection ledger engineered for microfinance routes with instant balance sync and PDF reporting.',
            image: finrouteCollectImg,
            tags: ['React', 'PWA / Offline', 'Fintech'],
        },
        {
            id: 'showcase-2',
            title: 'FinRoute ERP Platform',
            url: 'app.finroute.in',
            category: 'Enterprise Web App',
            description:
                'Paperless lending ERP uniting customers, routes, collections, expenses, and live executive analytics in one workspace.',
            image: finrouteErpImg,
            tags: ['React', 'Django REST', 'Analytics'],
        },
        {
            id: 'showcase-3',
            title: 'Tossatale',
            url: 'tossatale.com',
            category: 'Editorial & Content Platform',
            description:
                'Atmosphere-rich digital storytelling publication combining custom illustration art direction with fast editorial reading.',
            image: tossataleImg,
            tags: ['Brand UI', 'Editorial', 'Dark Mode'],
        },
        {
            id: 'showcase-4',
            title: 'Prestige Luxury Real Estate',
            url: 'prestige-estates.in',
            category: 'Luxury Property Platform',
            description:
                'High-conversion luxury real estate showcase with cinematic architectural hero framing, curated listings, and instant consultation booking.',
            image: prestigeRealtyImg,
            tags: ['Luxury UI', 'Lead Gen', 'Responsive'],
        },
        {
            id: 'showcase-5',
            title: 'Krishna Vihari Arts',
            url: 'krishnavihariarts.com',
            category: 'Art & Custom Gallery',
            description:
                'Warm editorial portfolio & commission portal for hand-painted spiritual murals, bespoke canvas art, and WhatsApp quote inquiries.',
            image: krishnaVihariImg,
            tags: ['Gallery UI', 'Custom Brand', 'WhatsApp CTA'],
        },
        {
            id: 'showcase-6',
            title: 'Full-Stack Developer Portfolio',
            url: 'vinay.dev',
            category: 'Personal Brand & Portfolio',
            description:
                'Interactive developer portfolio showcasing Python, Django, React, and full-stack cloud projects with clean recruiter-ready resume access.',
            image: vinayPortfolioImg,
            tags: ['React', 'Portfolio', 'Interactive'],
        },
    ];

    const heroShowcases = signatureShowcase.slice(0, 3);
    const activeShowcase = heroShowcases[activeShowcaseIdx];
    const servicePreviewImages = [
        finrouteErpImg,
        prestigeRealtyImg,
        krishnaVihariImg,
        tossataleImg,
        finrouteCollectImg,
        vinayPortfolioImg,
    ];

    const faqs = [
        {
            question: 'What services does Digital Core offer?',
            answer: 'Digital Core offers custom web development, mobile app development, e-commerce platforms, UI/UX design systems, technical SEO, and cloud deployment engineered for long-term scale.',
        },
        {
            question: 'How much does web development cost in India?',
            answer: 'Pricing depends on project scope, integrations, and timeline. We offer transparent annual and milestone packages for startups and growing enterprises. Reach out for a tailored proposal.',
        },
        {
            question: 'How long does it take to build a website?',
            answer: 'Focused marketing sites typically launch in 2–3 weeks, while custom web applications and SaaS platforms ship in 6–12 weeks with weekly interactive previews.',
        },
        {
            question: 'Do you provide SEO services?',
            answer: 'Yes. Every build ships with semantic markup, Schema.org structured data, Core Web Vitals optimization, and optional ongoing SEO growth retainers.',
        },
        {
            question: 'Do you offer support after website launch?',
            answer: 'Yes. Every launch includes structured maintenance, security updates, performance monitoring, and priority engineering support.',
        },
    ];

    return (
        <div className="bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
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
                            'Design-led web engineering studio specializing in React, Node.js, Django, and modern digital products.',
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
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
                <AmbientBackground variant="hero" />

                <div className="container-custom relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
                        {/* Left Column — Editorial Copy */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="lg:col-span-6 space-y-7"
                        >
                            <div className="cyber-badge">
                                <span className="w-2 h-2 rounded-full bg-brand-600 dark:bg-brand-400" />
                                <span>Design-Led Web & Product Engineering</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-heading font-extrabold leading-[1.06] tracking-[-0.035em] text-zinc-950 dark:text-white">
                                Crafting Digital Products That{' '}
                                <span className="text-rgb-gradient">Command Attention</span>
                            </h1>

                            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
                                We partner with ambitious brands to design and engineer fast,
                                conversion-focused websites, SaaS platforms, and mobile experiences
                                with unmistakable visual craft.
                            </p>

                            <div className="flex flex-wrap gap-3.5 pt-1">
                                <Link to="/contact">
                                    <Button
                                        variant="rgb"
                                        size="lg"
                                        icon={<FaArrowRight className="text-xs" />}
                                        iconPosition="right"
                                    >
                                        Start Your Project
                                    </Button>
                                </Link>
                                <Link to="/projects">
                                    <Button variant="secondary" size="lg">
                                        Explore Portfolio
                                    </Button>
                                </Link>
                            </div>

                            {/* Clean Editorial Metrics */}
                            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-200 dark:border-white/10 max-w-md">
                                <div>
                                    <p className="text-2xl sm:text-3xl font-heading font-extrabold text-zinc-950 dark:text-white">
                                        50<span className="text-brand-600 dark:text-brand-400">+</span>
                                    </p>
                                    <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                                        Projects Shipped
                                    </p>
                                </div>
                                <div>
                                    <p className="text-2xl sm:text-3xl font-heading font-extrabold text-zinc-950 dark:text-white">
                                        30<span className="text-brand-600 dark:text-brand-400">+</span>
                                    </p>
                                    <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                                        Happy Clients
                                    </p>
                                </div>
                                <div>
                                    <p className="text-2xl sm:text-3xl font-heading font-extrabold text-zinc-950 dark:text-white">
                                        5.0<span className="text-amber-500">★</span>
                                    </p>
                                    <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                                        Client Rating
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column — Real Shipped Work Interactive Studio Frame */}
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="lg:col-span-6"
                        >
                            <div className="rounded-3xl bg-white dark:bg-zinc-900/90 border border-zinc-200/90 dark:border-white/10 p-3 shadow-elevated">
                                {/* Top Browser Chrome + Product Switcher */}
                                <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-3 mb-2 border-b border-zinc-100 dark:border-white/10">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                                        <span className="ml-2 font-mono text-[11px] text-zinc-400 hidden sm:inline">
                                            {activeShowcase.url}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        {heroShowcases.map((item, index) => (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => setActiveShowcaseIdx(index)}
                                                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${activeShowcaseIdx === index
                                                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                                                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                                                    }`}
                                            >
                                                {item.title.split(' ')[0]}
                                                {index === 0 ? ' Collect' : index === 1 ? ' ERP' : ''}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Crisp Real Product Screenshot */}
                                <div className="relative rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-950 aspect-[16/9] border border-zinc-200/70 dark:border-white/10">
                                    <AnimatePresence mode="wait">
                                        <motion.img
                                            key={activeShowcase.id}
                                            src={activeShowcase.image}
                                            alt={`${activeShowcase.title} — Built by DigitalCore`}
                                            initial={{ opacity: 0, scale: 1.02 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="w-full h-full object-cover object-top"
                                        />
                                    </AnimatePresence>
                                </div>

                                {/* Clean Integrated Caption Bar (No Overlap!) */}
                                <div className="grid grid-cols-3 gap-3 pt-3 px-1">
                                    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-zinc-50 dark:bg-white/[0.04] border border-zinc-200/70 dark:border-white/10">
                                        <FaBolt className="text-brand-600 dark:text-brand-400 shrink-0 text-sm" />
                                        <div className="min-w-0">
                                            <p className="text-xs font-semibold text-zinc-900 dark:text-white truncate">
                                                99.9% Speed
                                            </p>
                                            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                                                Core Web Vitals
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-zinc-50 dark:bg-white/[0.04] border border-zinc-200/70 dark:border-white/10">
                                        <FaShieldAlt className="text-secondary-600 dark:text-secondary-400 shrink-0 text-sm" />
                                        <div className="min-w-0">
                                            <p className="text-xs font-semibold text-zinc-900 dark:text-white truncate">
                                                Enterprise
                                            </p>
                                            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                                                Secure Stack
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-zinc-50 dark:bg-white/[0.04] border border-zinc-200/70 dark:border-white/10">
                                        <FaCheckCircle className="text-emerald-600 dark:text-emerald-400 shrink-0 text-sm" />
                                        <div className="min-w-0">
                                            <p className="text-xs font-semibold text-zinc-900 dark:text-white truncate">
                                                On-Time
                                            </p>
                                            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                                                Milestone Tracked
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ================= TECHNOLOGIES MARQUEE ================= */}
            <section className="py-12 border-y border-zinc-200/80 dark:border-white/10 bg-white/60 dark:bg-zinc-950/60">
                <div className="container-custom text-center mb-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                        Powered by Modern Engineering
                    </p>
                </div>

                <Suspense
                    fallback={
                        <div className="h-24 flex items-center justify-center">
                            <div className="animate-pulse bg-zinc-200 dark:bg-white/5 h-16 w-3/4 rounded-2xl" />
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
            <section className="section-padding">
                <div className="container-custom">
                    <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                        <div className="max-w-2xl">
                            <span className="cyber-badge mb-4">Capabilities</span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold text-zinc-950 dark:text-white">
                                End-to-End Digital Craft
                            </h2>
                            <p className="text-zinc-600 dark:text-zinc-400 mt-4 text-base md:text-lg">
                                From bespoke brand interfaces to scalable cloud applications, every
                                detail is designed for clarity and performance.
                            </p>
                        </div>
                        <Link to="/services">
                            <Button
                                variant="secondary"
                                icon={<FaArrowRight className="text-xs" />}
                                iconPosition="right"
                            >
                                View All Services
                            </Button>
                        </Link>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.slice(0, 6).map((service, idx) => {
                            const IconComponent = Icons[service.icon] || Icons.FaCode;
                            const isFeatured = idx === 0;
                            const previewImg = servicePreviewImages[idx % servicePreviewImages.length];

                            return (
                                <Reveal
                                    key={service.id}
                                    delay={idx * 0.05}
                                    className={isFeatured ? 'lg:col-span-2' : ''}
                                >
                                    <Card
                                        variant={isFeatured ? 'rgb' : 'bento'}
                                        className="h-full group"
                                    >
                                        <div
                                            className={`flex flex-col h-full justify-between gap-6 ${
                                                isFeatured ? 'md:flex-row md:items-center' : ''
                                            }`}
                                        >
                                            <div className={isFeatured ? 'md:w-1/2 flex flex-col justify-between h-full' : ''}>
                                                <div>
                                                    <div className="flex items-center justify-between mb-5">
                                                        <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-500/15 border border-brand-200/80 dark:border-brand-400/25 flex items-center justify-center text-brand-600 dark:text-brand-400 text-xl transition-transform duration-300 group-hover:scale-105">
                                                            <IconComponent />
                                                        </div>
                                                        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                                                            0{idx + 1}
                                                        </span>
                                                    </div>

                                                    <h3 className="text-xl md:text-2xl font-heading font-bold text-zinc-950 dark:text-white mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                                        {service.title}
                                                    </h3>
                                                    <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed mb-5">
                                                        {service.description}
                                                    </p>
                                                </div>

                                                <Link
                                                    to={`/services/${service.id}`}
                                                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
                                                >
                                                    <span>Learn more</span>
                                                    <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
                                                </Link>
                                            </div>

                                            {/* Rich Visual Preview Inside Service Cards */}
                                            <div
                                                className={`${
                                                    isFeatured ? 'md:w-1/2' : 'w-full'
                                                } rounded-xl overflow-hidden border border-zinc-200/80 dark:border-white/10 bg-zinc-100 dark:bg-zinc-950 aspect-[16/9] shadow-sm`}
                                            >
                                                <img
                                                    src={previewImg}
                                                    alt={`${service.title} showcase`}
                                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                                />
                                            </div>
                                        </div>
                                    </Card>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ================= FEATURED WORK / STUDIO SHOWCASE ================= */}
            <section className="section-padding bg-zinc-100/70 dark:bg-zinc-950/70 border-y border-zinc-200/80 dark:border-white/10">
                <div className="container-custom">
                    <Reveal className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-14">
                        <div className="max-w-xl">
                            <span className="cyber-badge mb-4">Selected Work</span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold text-zinc-950 dark:text-white">
                                Visual Craft & Product Launches
                            </h2>
                        </div>
                        <Link to="/projects">
                            <Button
                                variant="secondary"
                                icon={<FaArrowRight className="text-xs" />}
                                iconPosition="right"
                            >
                                View All Projects
                            </Button>
                        </Link>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                        {(featuredProjects.length > 0 ? featuredProjects : signatureShowcase).map(
                            (item, idx) => {
                                const fallbackImages = [
                                    finrouteCollectImg,
                                    finrouteErpImg,
                                    tossataleImg,
                                    prestigeRealtyImg,
                                    krishnaVihariImg,
                                    vinayPortfolioImg,
                                ];
                                const isRealProject = featuredProjects.length > 0;
                                const targetLink = isRealProject
                                    ? `/projects/${item.id}`
                                    : '/projects';

                                return (
                                    <Reveal key={item.id} delay={idx * 0.07}>
                                        <Card padding={false} className="group h-full flex flex-col">
                                            <div className="relative aspect-[16/9] overflow-hidden border-b border-zinc-200/80 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900">
                                                <img
                                                    src={item.image || fallbackImages[idx % fallbackImages.length]}
                                                    alt={item.title}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 dark:bg-zinc-950/85 backdrop-blur-md border border-zinc-200 dark:border-white/15 text-xs font-semibold text-zinc-900 dark:text-white">
                                                    {item.category}
                                                </span>
                                            </div>
                                            <div className="p-6 flex-1 flex flex-col justify-between">
                                                <div>
                                                    <h3 className="text-xl font-heading font-bold text-zinc-950 dark:text-white mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                                        {item.title}
                                                    </h3>
                                                    <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-5 line-clamp-2">
                                                        {item.description}
                                                    </p>
                                                </div>
                                                <Link
                                                    to={targetLink}
                                                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
                                                >
                                                    <span>
                                                        {isRealProject
                                                            ? 'View Case Study'
                                                            : 'Explore Portfolio'}
                                                    </span>
                                                    <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                                                </Link>
                                            </div>
                                        </Card>
                                    </Reveal>
                                );
                            }
                        )}
                    </div>
                </div>
            </section>

            {/* ================= TESTIMONIALS ================= */}
            <section className="section-padding">
                <div className="container-custom">
                    <Reveal className="text-center max-w-2xl mx-auto mb-14">
                        <span className="cyber-badge mb-4">Client Stories</span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold text-zinc-950 dark:text-white">
                            Trusted by Growing Businesses
                        </h2>
                    </Reveal>

                    {activeTestimonials.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                            {activeTestimonials.map((testimonial, idx) => (
                                <Reveal key={testimonial.id} delay={idx * 0.07}>
                                    <Card className="h-full flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center justify-between mb-5">
                                                <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-500/15 border border-brand-200 dark:border-brand-400/25 flex items-center justify-center text-brand-600 dark:text-brand-400">
                                                    <FaQuoteLeft className="text-sm" />
                                                </div>
                                                <div className="flex items-center gap-1 text-amber-400 text-xs">
                                                    {[...Array(5)].map((_, i) => (
                                                        <FaStar key={i} />
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-zinc-700 dark:text-zinc-300 text-sm md:text-base leading-relaxed mb-6">
                                                "{testimonial.content}"
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3.5 pt-4 border-t border-zinc-200/80 dark:border-white/10">
                                            <img
                                                src={
                                                    testimonial.avatar ||
                                                    'https://via.placeholder.com/100?text=DC'
                                                }
                                                alt={testimonial.name}
                                                className="w-11 h-11 rounded-full object-cover border border-zinc-200 dark:border-white/15"
                                            />
                                            <div>
                                                <h4 className="font-heading font-bold text-zinc-950 dark:text-white text-sm">
                                                    {testimonial.name}
                                                </h4>
                                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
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
                            title="Client Stories Coming Soon"
                            description="We're curating our latest partner reviews. Reach out to start your project with us."
                            icon={FaLayerGroup}
                        />
                    )}
                </div>
            </section>

            {/* ================= EDITORIAL CTA BANNER ================= */}
            <section className="py-10 md:py-16">
                <div className="container-custom">
                    <Reveal>
                        <div className="relative rounded-3xl bg-zinc-950 dark:bg-zinc-900 border border-zinc-800 dark:border-white/15 p-8 md:p-14 overflow-hidden shadow-elevated">
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-600/25 blur-[110px]"
                            />
                            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                                <div className="lg:col-span-7 space-y-4">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-brand-300 border border-white/15">
                                        Ready when you are
                                    </span>
                                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-white">
                                        Have an ambitious project in mind?
                                    </h2>
                                    <p className="text-zinc-400 text-sm md:text-base max-w-xl">
                                        Websites, web applications, startups, or complete brand
                                        redesigns — let's build something unforgettable together.
                                    </p>
                                    <div className="pt-2">
                                        <Link to="/contact">
                                            <Button
                                                variant="rgb"
                                                size="lg"
                                                icon={<FaArrowRight className="text-xs" />}
                                                iconPosition="right"
                                            >
                                                Get Free Consultation
                                            </Button>
                                        </Link>
                                    </div>
                                </div>

                                <div className="lg:col-span-5 hidden sm:grid grid-cols-2 gap-3">
                                    <div className="rounded-2xl overflow-hidden border border-white/15 shadow-lg aspect-[16/10]">
                                        <img
                                            src={prestigeRealtyImg}
                                            alt="Prestige Luxury Real Estate"
                                            className="w-full h-full object-cover object-top"
                                        />
                                    </div>
                                    <div className="rounded-2xl overflow-hidden border border-white/15 shadow-lg aspect-[16/10]">
                                        <img
                                            src={krishnaVihariImg}
                                            alt="Krishna Vihari Arts"
                                            className="w-full h-full object-cover object-top"
                                        />
                                    </div>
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
                            <span className="cyber-badge">FAQ</span>
                            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-zinc-950 dark:text-white">
                                Common Questions
                            </h2>
                            <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed">
                                Clear timelines, transparent pricing, and long-term engineering
                                partnership.
                            </p>
                            <div className="pt-2">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                                >
                                    <span>Talk to us directly</span>
                                    <FaArrowRight className="text-xs" />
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
