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
        glass: 'glass-card',
        rgb: 'rgb-border bg-obsidian-300/90 backdrop-blur-xl rounded-2xl shadow-glass',
        bento: 'glass-card bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-transparent',
        solid: 'bg-obsidian-200 border border-white/10 rounded-2xl shadow-glass',
    };

    const hoverStyles = hover
        ? 'hover:border-cyber-cyan/40 hover:shadow-glow-rgb hover:-translate-y-1 transition-all duration-300'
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
                        background: `radial-gradient(360px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 240, 255, 0.14), rgba(168, 85, 247, 0.06) 45%, transparent 75%)`,
                    }}
                />
            )}
            <div className="relative z-10 h-full">{children}</div>
        </div>
    );
};

export default Card;
