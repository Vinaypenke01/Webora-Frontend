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
        'btn relative overflow-hidden font-semibold transition-all duration-200 inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100';

    const variants = {
        primary: 'btn-primary',
        rgb: 'btn-rgb',
        secondary: 'btn-secondary',
        accent: 'btn-accent',
        glass: 'bg-white/90 text-zinc-900 border border-zinc-200 hover:bg-zinc-100 hover:border-zinc-300 dark:bg-white/[0.06] dark:text-white dark:border-white/15 dark:hover:bg-white/[0.12] dark:hover:border-white/25 backdrop-blur-md',
        outline: 'bg-transparent border border-zinc-300 text-zinc-900 hover:bg-zinc-100 dark:border-white/20 dark:text-white dark:hover:bg-white/[0.08]',
        ghost: 'bg-transparent text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-white/[0.08]',
        danger: 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-600 hover:text-white dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/35 dark:hover:bg-rose-500/30 dark:hover:text-white',
    };

    const sizes = {
        xs: 'px-2.5 py-1.5 text-xs rounded-lg',
        sm: 'px-4 py-2 text-sm rounded-xl',
        md: 'px-5 py-2.5 text-sm md:text-base rounded-xl',
        lg: 'px-7 py-3.5 text-base rounded-xl',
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
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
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
