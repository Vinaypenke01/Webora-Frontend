const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    onClick,
    type = 'button',
    disabled = false,
    loading = false,
    isLoading = false,
    icon,
    iconPosition = 'left',
    className = '',
    ...props
}) => {
    const baseStyles =
        'btn relative overflow-hidden font-semibold transition-all duration-300 inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100';

    const variants = {
        primary: 'btn-primary',
        rgb: 'btn-rgb',
        secondary: 'btn-secondary',
        accent: 'btn-accent',
        glass: 'bg-white/[0.06] text-white border border-white/15 backdrop-blur-xl hover:bg-white/[0.12] hover:border-cyber-cyan/50 hover:shadow-glow-cyan',
        outline: 'bg-transparent border border-cyber-cyan/60 text-cyber-cyan hover:bg-cyber-cyan/15 hover:border-cyber-cyan hover:shadow-glow-cyan',
        ghost: 'bg-transparent text-slate-300 hover:text-white hover:bg-white/[0.08]',
        danger: 'bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30 hover:text-white hover:shadow-[0_0_20px_-4px_rgba(244,63,94,0.5)]',
    };

    const sizes = {
        xs: 'px-2.5 py-1.5 text-xs rounded-lg',
        sm: 'px-4 py-2 text-sm rounded-xl',
        md: 'px-6 py-3 text-sm md:text-base rounded-xl',
        lg: 'px-8 py-4 text-base md:text-lg rounded-2xl',
    };

    const activeVariant = variants[variant] || variants.primary;
    const activeSize = sizes[size] || sizes.md;

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading || isLoading}
            className={`${baseStyles} ${activeVariant} ${activeSize} ${className}`}
            {...props}
        >
            {(loading || isLoading) ? (
                <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-85" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Processing...</span>
                </>
            ) : (
                <>
                    {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
                    <span>{children}</span>
                    {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
                </>
            )}
        </button>
    );
};

export default Button;
