import Loader from './Loader';

const LoadingFallback = () => {
    return (
        <div className="min-h-[60vh] flex items-center justify-center bg-obsidian">
            <Loader size="md" text="Initializing Interface..." />
        </div>
    );
};

export default LoadingFallback;
