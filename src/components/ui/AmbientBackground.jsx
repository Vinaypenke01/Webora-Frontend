const AmbientBackground = ({ variant = 'default', className = '' }) => {
    return (
        <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        >
            {/* Architectural Subtle Grid */}
            <div className="absolute inset-0 bg-cyber-grid opacity-80 dark:opacity-70" />

            {/* Soft Editorial Cobalt Atmospheric Wash (Top Right) */}
            <div
                className={`absolute -top-36 -right-24 w-[440px] h-[440px] md:w-[640px] md:h-[640px] rounded-full blur-[130px] animate-aurora ${
                    variant === 'hero'
                        ? 'bg-brand-500/[0.12] dark:bg-brand-500/[0.16]'
                        : 'bg-brand-500/[0.08] dark:bg-brand-500/[0.12]'
                }`}
            />

            {/* Soft Indigo Secondary Wash (Bottom Left) */}
            <div
                className="absolute -bottom-40 -left-24 w-[400px] h-[400px] md:w-[560px] md:h-[560px] rounded-full bg-secondary-500/[0.09] dark:bg-secondary-500/[0.14] blur-[140px] animate-aurora"
                style={{ animationDelay: '-7s' }}
            />

            {/* Soft Top Fade */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,transparent_0%,rgba(250,250,250,0.65)_85%)] dark:bg-[radial-gradient(ellipse_at_50%_0%,transparent_0%,rgba(9,9,11,0.7)_85%)]" />
        </div>
    );
};

export default AmbientBackground;
