import { Link } from 'react-router-dom';
import {
    FaFacebook,
    FaTwitter,
    FaLinkedin,
    FaInstagram,
    FaGithub,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
} from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import BrandLogo from './ui/BrandLogo';

const Footer = () => {
    const { settings } = useApp();

    const quickLinks = [
        { name: 'About Us', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Projects', path: '/projects' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/contact' },
    ];

    const services = [
        { name: 'Website Development', path: '/services' },
        { name: 'Web Applications', path: '/services' },
        { name: 'UI/UX Design', path: '/services' },
        { name: 'Maintenance & Support', path: '/services' },
        { name: 'SEO & Performance', path: '/services' },
    ];

    const socialLinks = [
        { icon: FaFacebook, url: settings.social?.facebook, name: 'Facebook' },
        { icon: FaTwitter, url: settings.social?.twitter, name: 'Twitter' },
        { icon: FaLinkedin, url: settings.social?.linkedin, name: 'LinkedIn' },
        { icon: FaInstagram, url: settings.social?.instagram, name: 'Instagram' },
        { icon: FaGithub, url: settings.social?.github, name: 'GitHub' },
    ];

    return (
        <footer className="bg-white dark:bg-[#0B0B0E] border-t border-zinc-200 dark:border-white/10 transition-colors duration-300">
            <div className="container-custom py-16 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
                    {/* Brand */}
                    <div className="space-y-5">
                        <BrandLogo size="md" showTagline />
                        <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                            {settings.tagline ||
                                'Design-led web engineering studio crafting fast, scalable digital products for ambitious teams.'}
                        </p>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-400/25 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Accepting new client projects</span>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-1">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url || '#'}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-brand-600 dark:hover:text-brand-400 hover:border-brand-300 dark:hover:border-brand-400/40 transition-all"
                                    aria-label={social.name}
                                >
                                    <social.icon className="text-sm" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white mb-5">
                            Company
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-brand-600 dark:hover:text-white transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white mb-5">
                            Services
                        </h3>
                        <ul className="space-y-3">
                            {services.map((service, index) => (
                                <li key={index}>
                                    <Link
                                        to={service.path}
                                        className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-brand-600 dark:hover:text-white transition-colors"
                                    >
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white mb-5">
                            Contact
                        </h3>
                        <ul className="space-y-3.5 text-sm">
                            <li className="flex items-start gap-3">
                                <FaEnvelope className="text-brand-600 dark:text-brand-400 mt-1 shrink-0" />
                                <span className="text-zinc-600 dark:text-zinc-400 break-all">
                                    {settings.email || 'info@digitalcore.co.in'}
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaPhone className="text-brand-600 dark:text-brand-400 mt-1 shrink-0" />
                                <span className="text-zinc-600 dark:text-zinc-400">
                                    {settings.phone || '+91 00000 00000'}
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="text-brand-600 dark:text-brand-400 mt-1 shrink-0" />
                                <span className="text-zinc-600 dark:text-zinc-400">
                                    {settings.address || 'India'}
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-zinc-200 dark:border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                    <p>
                        © {new Date().getFullYear()} {settings.companyName || 'Digital Core'}. All
                        rights reserved.
                    </p>
                    <div className="flex flex-wrap items-center gap-6">
                        <Link
                            to="/admin/login"
                            className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                        >
                            Admin Portal
                        </Link>
                        <Link
                            to="/privacy-policy"
                            className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            to="/terms-and-conditions"
                            className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                        >
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
