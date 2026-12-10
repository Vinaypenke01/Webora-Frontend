const AmbientBackground = ({ variant = 'default', className = '' }) => {
    return (
        <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        >
            {/* Subtle Cyber Grid */}
            <div className="absolute inset-0 bg-cyber-grid opacity-70" />

            {/* Top-left Cyan / Indigo Aurora */}
            <div
                className={`absolute -top-32 -left-24 w-[420px] h-[420px] md:w-[580px] md:h-[580px] rounded-full blur-[120px] animate-aurora ${
                    variant === 'hero'
                        ? 'bg-cyber-cyan/20'
                        : 'bg-cyber-cyan/12'
                }`}
            />

            {/* Top-right Violet / Magenta Aurora */}
            <div
                className={`absolute top-1/4 -right-28 w-[380px] h-[380px] md:w-[540px] md:h-[540px] rounded-full blur-[130px] animate-aurora ${
                    variant === 'hero'
                        ? 'bg-cyber-violet/25'
                        : 'bg-cyber-violet/15'
                }`}
                style={{ animationDelay: '-5s' }}
            />

            {/* Bottom-center Plasma Magenta Glow */}
            <div
                className="absolute -bottom-40 left-1/3 w-[360px] h-[360px] md:w-[500px] md:h-[500px] rounded-full bg-cyber-magenta/12 blur-[140px] animate-aurora"
                style={{ animationDelay: '-9s' }}
            />

            {/* Subtle radial vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,transparent_0%,rgba(5,7,15,0.65)_85%)]" />
        </div>
    );
};

export default AmbientBackground;
