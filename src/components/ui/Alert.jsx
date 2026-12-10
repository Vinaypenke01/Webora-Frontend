import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';
import { useState, useEffect } from 'react';

const Alert = ({
    type = 'info',
    message,
    dismissible = true,
    autoClose = false,
    duration = 5000,
    onClose,
}) => {
    const [visible, setVisible] = useState(true);

    const handleClose = () => {
        setVisible(false);
        if (onClose) onClose();
    };

    useEffect(() => {
        if (autoClose) {
            const timer = setTimeout(() => {
                setVisible(false);
                if (onClose) onClose();
            }, duration);

            return () => clearTimeout(timer);
        }
    }, [autoClose, duration, onClose]);

    if (!visible) return null;

    const types = {
        success: {
            bg: 'bg-emerald-500/10 border-emerald-400/40',
            text: 'text-emerald-200',
            icon: FaCheckCircle,
            iconColor: 'text-cyber-mint',
        },
        error: {
            bg: 'bg-rose-500/10 border-rose-400/40',
            text: 'text-rose-200',
            icon: FaExclamationCircle,
            iconColor: 'text-rose-400',
        },
        warning: {
            bg: 'bg-amber-500/10 border-amber-400/40',
            text: 'text-amber-200',
            icon: FaExclamationCircle,
            iconColor: 'text-cyber-amber',
        },
        info: {
            bg: 'bg-cyber-cyan/10 border-cyber-cyan/40',
            text: 'text-cyan-100',
            icon: FaInfoCircle,
            iconColor: 'text-cyber-cyan',
        },
    };

    const config = types[type] || types.info;
    const Icon = config.icon;

    return (
        <div className={`${config.bg} border backdrop-blur-md p-4 rounded-xl animate-slide-down`}>
            <div className="flex items-start gap-3">
                <Icon className={`${config.iconColor} text-lg mt-0.5 shrink-0`} />
                <p className={`${config.text} text-sm flex-1 leading-relaxed`}>{message}</p>
                {dismissible && (
                    <button
                        onClick={handleClose}
                        className={`${config.text} hover:text-white transition-colors shrink-0`}
                        aria-label="Close alert"
                    >
                        <FaTimes />
                    </button>
                )}
            </div>
        </div>
    );
};

export default Alert;
