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
            className={`flex flex-col items-center justify-center py-14 px-6 text-center rounded-2xl bg-white/[0.03] border border-dashed border-white/15 backdrop-blur-md ${className}`}
        >
            <div className="w-16 h-16 bg-cyber-cyan/10 border border-cyber-cyan/25 rounded-2xl flex items-center justify-center mb-4 shadow-glow-cyan">
                <Icon className="text-3xl text-cyber-cyan" />
            </div>
            <h3 className="text-xl font-heading font-bold text-white mb-2">{title}</h3>
            <p className="text-slate-400 max-w-md mb-6 text-sm md:text-base">{description}</p>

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
