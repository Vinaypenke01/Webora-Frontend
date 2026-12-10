import { useMemo } from 'react';
import * as Icons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';

const TechAutoSlider = ({ technologies = [] }) => {
    const activeTechs = useMemo(() => {
        const active = technologies.filter((t) => t.active);
        return [...active, ...active, ...active];
    }, [technologies]);

    return (
        <>
            <style>{`
                @keyframes scroll-tech-left {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.333%); }
                }

                .tech-infinite-scroll {
                    animation: scroll-tech-left 34s linear infinite;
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

            <div className="w-full py-8 relative overflow-hidden">
                <div className="relative z-10 w-full">
                    <div className="tech-scroll-container w-full">
                        <div className="tech-infinite-scroll flex gap-4 w-max px-4">
                            {activeTechs.map((tech, index) => {
                                const IconComponent =
                                    Icons[tech.icon] || SiIcons[tech.icon] || Icons.FaCode;
                                const isNeutralDark =
                                    tech.color === '#000000' ||
                                    tech.color === '#000' ||
                                    tech.color?.toLowerCase() === '#092e20';

                                return (
                                    <div
                                        key={`${tech.id}-${index}`}
                                        className="group flex-shrink-0 px-6 py-4 rounded-2xl bg-white dark:bg-zinc-900/75 border border-zinc-200/90 dark:border-white/10 shadow-soft hover:border-brand-500/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3.5"
                                    >
                                        <div
                                            className="w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-100 dark:bg-white/[0.06] transition-transform duration-300 group-hover:scale-110"
                                        >
                                            <IconComponent
                                                className={`text-2xl ${
                                                    isNeutralDark
                                                        ? 'text-zinc-900 dark:text-white'
                                                        : ''
                                                }`}
                                                style={
                                                    isNeutralDark
                                                        ? undefined
                                                        : { color: tech.color }
                                                }
                                            />
                                        </div>
                                        <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 whitespace-nowrap">
                                            {tech.name}
                                        </span>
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
