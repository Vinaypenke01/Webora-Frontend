import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Pagination = ({
    currentPage,
    totalPages,
    onPageChange,
    maxVisible = 5,
}) => {
    if (totalPages <= 1) return null;

    const getPageNumbers = () => {
        const pages = [];
        const halfVisible = Math.floor(maxVisible / 2);

        let startPage = Math.max(1, currentPage - halfVisible);
        let endPage = Math.min(totalPages, currentPage + halfVisible);

        if (currentPage <= halfVisible) {
            endPage = Math.min(totalPages, maxVisible);
        }
        if (currentPage >= totalPages - halfVisible) {
            startPage = Math.max(1, totalPages - maxVisible + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }

        return pages;
    };

    const pages = getPageNumbers();

    const baseBtn =
        'px-3.5 py-2 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-cyber-cyan/50 hover:bg-white/[0.08] transition-all font-mono text-sm';

    return (
        <div className="flex items-center justify-center gap-2">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`${baseBtn} disabled:opacity-40 disabled:cursor-not-allowed`}
                aria-label="Previous page"
            >
                <FaChevronLeft />
            </button>

            {pages[0] > 1 && (
                <>
                    <button onClick={() => onPageChange(1)} className={baseBtn}>
                        1
                    </button>
                    {pages[0] > 2 && <span className="px-2 text-slate-500">...</span>}
                </>
            )}

            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`px-4 py-2 rounded-xl font-mono text-sm transition-all ${
                        currentPage === page
                            ? 'bg-gradient-to-r from-cyber-cyan to-cyber-indigo text-obsidian font-bold shadow-glow-cyan'
                            : baseBtn
                    }`}
                >
                    {page}
                </button>
            ))}

            {pages[pages.length - 1] < totalPages && (
                <>
                    {pages[pages.length - 1] < totalPages - 1 && (
                        <span className="px-2 text-slate-500">...</span>
                    )}
                    <button onClick={() => onPageChange(totalPages)} className={baseBtn}>
                        {totalPages}
                    </button>
                </>
            )}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`${baseBtn} disabled:opacity-40 disabled:cursor-not-allowed`}
                aria-label="Next page"
            >
                <FaChevronRight />
            </button>
        </div>
    );
};

export default Pagination;
