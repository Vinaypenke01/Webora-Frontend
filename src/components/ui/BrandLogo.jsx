const BrandLogo = ({ showTagline = false, size = 'md', className = '' }) => {
    const iconSizes = {
        sm: 'w-9 h-9',
        md: 'w-10 h-10 sm:w-11 sm:h-11',
        lg: 'w-12 h-12 sm:w-14 sm:h-14',
    };

    const textSizes = {
        sm: 'text-lg',
        md: 'text-xl sm:text-[22px]',
        lg: 'text-2xl sm:text-3xl',
    };

    return (
        <div className={`inline-flex items-center gap-3 select-none ${className}`}>
            {/* Crisp Interlocking DC Monogram Mark */}
            <div
                className={`${iconSizes[size] || iconSizes.md} rounded-xl bg-gradient-to-br from-brand-600 via-secondary-600 to-accent-500 p-[1.5px] shadow-glow-cyan shrink-0`}
            >
                <div className="w-full h-full rounded-[10.5px] bg-white dark:bg-zinc-950 flex items-center justify-center">
                    <svg
                        viewBox="0 0 40 40"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-7 h-7"
                        aria-hidden="true"
                    >
                        <defs>
                            <linearGradient id="dcGrad1" x1="4" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#0EA5E9" />
                                <stop offset="50%" stopColor="#2563EB" />
                                <stop offset="100%" stopColor="#6366F1" />
                            </linearGradient>
                        </defs>
                        {/* Interlocking D */}
                        <path
                            d="M7 10H15.5C21.2 10 25 14.1 25 20C25 25.9 21.2 30 15.5 30H7V10ZM11.5 14.2V25.8H15.2C18.4 25.8 20.4 23.5 20.4 20C20.4 16.5 18.4 14.2 15.2 14.2H11.5Z"
                            fill="url(#dcGrad1)"
                        />
                        {/* Interlocking C */}
                        <path
                            d="M33.2 26.7C31.5 28.8 29 30 26.2 30C20.7 30 16.7 25.8 16.7 20C16.7 14.2 20.7 10 26.2 10C29 10 31.5 11.2 33.2 13.3L29.8 16C28.9 14.8 27.6 14.2 26.1 14.2C23.1 14.2 21.2 16.6 21.2 20C21.2 23.4 23.1 25.8 26.1 25.8C27.6 25.8 28.9 25.2 29.8 24L33.2 26.7Z"
                            fill="url(#dcGrad1)"
                            fillOpacity="0.92"
                        />
                    </svg>
                </div>
            </div>

            {/* Crisp Wordmark */}
            <div className="flex flex-col leading-none">
                <span
                    className={`${textSizes[size] || textSizes.md} font-heading font-extrabold tracking-tight text-zinc-950 dark:text-white`}
                >
                    Digital<span className="text-brand-600 dark:text-brand-400">Core</span>
                </span>
                {showTagline && (
                    <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mt-1 tracking-wide">
                        Building Your Digital Presence
                    </span>
                )}
            </div>
        </div>
    );
};

export default BrandLogo;
