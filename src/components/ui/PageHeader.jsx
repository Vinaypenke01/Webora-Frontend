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
        <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden bg-[#FAFAFA] dark:bg-[#09090B] border-b border-zinc-200 dark:border-white/10">
            {image ? (
                <>
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-15 dark:opacity-25 scale-105"
                        style={{ backgroundImage: `url(${image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFA]/85 via-[#FAFAFA]/80 to-[#FAFAFA] dark:from-[#09090B]/85 dark:via-[#09090B]/75 dark:to-[#09090B]" />
                </>
            ) : null}

            <AmbientBackground />

            <div className="container-custom relative z-10">
                {breadcrumbs.length > 0 && (
                    <nav className="mb-5 animate-fade-in" aria-label="Breadcrumb">
                        <ol className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 backdrop-blur-md text-xs font-medium text-zinc-600 dark:text-zinc-400">
                            {breadcrumbs.map((crumb, index) => (
                                <li key={index} className="flex items-center">
                                    {index > 0 && <span className="mx-2 text-zinc-400 dark:text-zinc-600">/</span>}
                                    {crumb.path ? (
                                        <Link
                                            to={crumb.path}
                                            className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                                        >
                                            {crumb.name}
                                        </Link>
                                    ) : (
                                        <span className="text-zinc-900 dark:text-white font-semibold">
                                            {crumb.name}
                                        </span>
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

                <h1 className="mb-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-white animate-slide-up">
                    {title}
                </h1>

                {subtitle && (
                    <p
                        className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed animate-slide-up"
                        style={{ animationDelay: '0.08s' }}
                    >
                        {subtitle}
                    </p>
                )}
            </div>
        </section>
    );
};

export default PageHeader;
