const Loader = ({ size = 'md', fullScreen = false, text = '' }) => {
    const sizes = {
        sm: 'w-12 h-12',
        md: 'w-20 h-20',
        lg: 'w-28 h-28',
    };

    const loader = (
        <div className="flex flex-col items-center justify-center gap-4">
            <div className={`${sizes[size] || sizes.md} relative`}>
                {/* Outer RGB rotating ring */}
                <div
                    className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyber-cyan border-r-cyber-violet animate-spin"
                    style={{ animationDuration: '1.6s' }}
                />

                {/* Middle reverse neon ring */}
                <div
                    className="absolute inset-2 rounded-full border-2 border-transparent border-b-cyber-magenta border-l-cyber-mint animate-spin"
                    style={{ animationDuration: '2.2s', animationDirection: 'reverse' }}
                />

                {/* Core glow */}
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-cyber-cyan/20 via-cyber-indigo/20 to-cyber-magenta/20 blur-sm animate-pulse" />

                {/* Center orb */}
                <div className="absolute inset-[36%] rounded-full bg-gradient-to-tr from-cyber-cyan to-cyber-violet shadow-glow-cyan animate-pulse" />
            </div>

            {text && (
                <p className="font-mono text-xs uppercase tracking-widest text-cyber-cyan animate-pulse">
                    {text}
                </p>
            )}
        </div>
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 bg-obsidian/90 backdrop-blur-xl flex items-center justify-center z-50">
                <div className="rgb-border bg-obsidian-300/90 p-10 rounded-3xl shadow-glow-rgb">
                    {loader}
                </div>
            </div>
        );
    }

    return loader;
};

export default Loader;
