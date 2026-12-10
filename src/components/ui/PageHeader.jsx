import { Link } from 'react-router-dom';
import AmbientBackground from './AmbientBackground';

const PageHeader = ({
    title,
    subtitle,
    breadcrumbs = [],
    badge,
    image,
}) => {
    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden bg-obsidian border-b border-white/10">
            {image ? (
                <>
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-25 scale-105"
                        style={{ backgroundImage: `url(${image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/70 to-obsidian" />
                </>
            ) : null}

            <AmbientBackground />

            <div className="container-custom relative z-10">
                {/* Breadcrumbs */}
                {breadcrumbs.length > 0 && (
                    <nav className="mb-6 animate-fade-in" aria-label="Breadcrumb">
                        <ol className="inline-flex flex-wrap items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md font-mono text-xs text-slate-300">
                            {breadcrumbs.map((crumb, index) => (
                                <li key={index} className="flex items-center">
                                    {index > 0 && <span className="mx-2 text-cyber-cyan/60">/</span>}
                                    {crumb.path ? (
                                        <Link
                                            to={crumb.path}
                                            className="hover:text-cyber-cyan transition-colors"
                                        >
                                            {crumb.name}
                                        </Link>
                                    ) : (
                                        <span className="text-cyber-cyan">{crumb.name}</span>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </nav>
                )}

                {badge && (
                    <div className="mb-4">
                        <span className="cyber-badge">{badge}</span>
                    </div>
                )}

                {/* Title */}
                <h1 className="mb-5 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight animate-slide-up">
                    <span className="bg-gradient-to-r from-white via-slate-100 to-cyber-cyan bg-clip-text text-transparent">
                        {title}
                    </span>
                </h1>

                {/* Subtitle */}
                {subtitle && (
                    <p
                        className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed animate-slide-up"
                        style={{ animationDelay: '0.1s' }}
                    >
                        {subtitle}
                    </p>
                )}
            </div>

            {/* Bottom RGB Accent Hairline */}
            <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyber-cyan/60 to-transparent" />
        </section>
    );
};

export default PageHeader;
