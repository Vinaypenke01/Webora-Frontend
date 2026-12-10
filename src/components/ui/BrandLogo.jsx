import logoCropped from '../../assets/logo-cropped.png';

const BrandLogo = ({ size = 'md', className = '' }) => {
    const heightClasses = {
        sm: 'h-8 sm:h-9',
        md: 'h-10 sm:h-11',
        lg: 'h-12 sm:h-14',
    };

    return (
        <div
            className={`inline-flex items-center select-none rounded-xl transition-all duration-200 dark:bg-white/95 dark:px-3 dark:py-1.5 dark:shadow-sm ${className}`}
        >
            <img
                src={logoCropped}
                alt="DigitalCore — Building Your Digital Presence"
                className={`${heightClasses[size] || heightClasses.md} w-auto object-contain`}
            />
        </div>
    );
};

export default BrandLogo;
