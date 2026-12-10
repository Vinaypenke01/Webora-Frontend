import { useMemo } from 'react';
import * as Icons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';

const TechAutoSlider = ({ technologies = [] }) => {
    const activeTechs = useMemo(() => {
        const active = technologies.filter((t) => t.active);
        return [...active, ...active, ...active];
    }, [technologies]);

    // Ensure dark brand colors (like #000000 for Next.js / Express) remain luminous on obsidian dark
    const resolveGlowColor = (hex) => {
        if (!hex) return '#00F0FF';
        const lower = hex.toLowerCase();
        if (lower === '#000000' || lower === '#000' || lower === '#092e20') {
            return '#00F0FF';
        }
        return hex;
    };

    return (
        <>
            <style>{`
                @keyframes scroll-tech-left {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.333%); }
                }

                .tech-infinite-scroll {
                    animation: scroll-tech-left 32s linear infinite;
                }

                .tech-infinite-scroll:hover {
                    animation-play-state: paused;
                }

                .tech-scroll-container {
                    mask: linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%);
                    -webkit-mask: linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%);
                }

                @media (prefers-reduced-motion: reduce) {
                    .tech-infinite-scroll {
                        animation: none;
                    }
                }
            `}</style>

            <div className="w-full py-10 relative overflow-hidden">
                <div className="relative z-10 w-full">
                    <div className="tech-scroll-container w-full">
                        <div className="tech-infinite-scroll flex gap-5 w-max px-4">
                            {activeTechs.map((tech, index) => {
                                const IconComponent =
                                    Icons[tech.icon] || SiIcons[tech.icon] || Icons.FaCode;
                                const color = resolveGlowColor(tech.color);

                                return (
                                    <div
                                        key={`${tech.id}-${index}`}
                                        className="group flex-shrink-0 w-44 h-40 rounded-2xl glass-card hover:border-cyber-cyan/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center justify-center p-5"
                                    >
                                        <div
                                            className="w-16 h-16 flex items-center justify-center mb-3 rounded-xl border border-white/10 transition-transform duration-300 group-hover:scale-110"
                                            style={{
                                                backgroundColor: `${color}18`,
                                                boxShadow: `0 0 24px -6px ${color}60`,
                                            }}
                                        >
                                            <IconComponent
                                                className="text-4xl"
                                                style={{ color }}
                                            />
                                        </div>
                                        <p className="font-mono text-sm font-semibold text-slate-200 group-hover:text-white text-center tracking-tight">
                                            {tech.name}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TechAutoSlider;
