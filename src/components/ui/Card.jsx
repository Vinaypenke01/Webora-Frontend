import { useState } from 'react';

const Card = ({
    children,
    className = '',
    hover = true,
    padding = true,
    variant = 'glass',
    spotlight = true,
    ...props
}) => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
        if (!spotlight) return;
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    const variantStyles = {
        glass: 'bg-white dark:bg-zinc-900/75 backdrop-blur-xl border border-zinc-200/90 dark:border-white/10 rounded-2xl shadow-soft',
        rgb: 'bg-white dark:bg-zinc-900/85 backdrop-blur-xl border border-brand-500/35 dark:border-brand-400/35 rounded-2xl shadow-glow-rgb',
        bento: 'bg-white dark:bg-zinc-900/70 backdrop-blur-xl border border-zinc-200/90 dark:border-white/10 rounded-2xl shadow-soft',
        solid: 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-2xl shadow-soft',
    };

    const hoverStyles = hover
        ? 'hover:border-brand-500/40 dark:hover:border-brand-400/40 hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-300'
        : 'transition-all duration-300';
    const paddingStyles = padding ? 'p-6' : '';

    return (
        <div
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`relative overflow-hidden ${variantStyles[variant] || variantStyles.glass} ${hoverStyles} ${paddingStyles} ${className}`}
            {...props}
        >
            {spotlight && hover && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
                    style={{
                        opacity: isHovered ? 1 : 0,
                        background: `radial-gradient(340px circle at ${mousePos.x}px ${mousePos.y}px, rgba(37, 99, 235, 0.08), transparent 70%)`,
                    }}
                />
            )}
            <div className="relative z-10 h-full">{children}</div>
        </div>
    );
};

export default Card;
