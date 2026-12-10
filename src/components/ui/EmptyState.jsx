import PropTypes from 'prop-types';
import { FaInbox } from 'react-icons/fa';
import Button from './Button';
import { Link } from 'react-router-dom';

const EmptyState = ({
    title = 'No Data Found',
    description = 'It looks like there is nothing here yet.',
    icon: Icon = FaInbox,
    actionLabel,
    actionLink,
    onAction,
    className = '',
}) => {
    return (
        <div
            className={`flex flex-col items-center justify-center py-14 px-6 text-center rounded-2xl bg-white dark:bg-zinc-900/50 border border-dashed border-zinc-300 dark:border-white/15 ${className}`}
        >
            <div className="w-14 h-14 bg-brand-50 dark:bg-brand-500/15 border border-brand-200 dark:border-brand-400/25 rounded-2xl flex items-center justify-center mb-4">
                <Icon className="text-2xl text-brand-600 dark:text-brand-400" />
            </div>
            <h3 className="text-xl font-heading font-bold text-zinc-950 dark:text-white mb-2">
                {title}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-md mb-6 text-sm md:text-base">
                {description}
            </p>

            {actionLabel &&
                (actionLink ? (
                    <Link to={actionLink}>
                        <Button variant="primary" size="md">
                            {actionLabel}
                        </Button>
                    </Link>
                ) : onAction ? (
                    <Button variant="primary" size="md" onClick={onAction}>
                        {actionLabel}
                    </Button>
                ) : null)}
        </div>
    );
};

EmptyState.propTypes = {
    title: PropTypes.string,
    description: PropTypes.string,
    icon: PropTypes.elementType,
    actionLabel: PropTypes.string,
    actionLink: PropTypes.string,
    onAction: PropTypes.func,
    className: PropTypes.string,
};

export default EmptyState;
