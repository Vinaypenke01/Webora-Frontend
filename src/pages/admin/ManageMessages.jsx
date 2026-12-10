import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FaTrash, FaCheckCircle } from 'react-icons/fa';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';

const ManageMessages = () => {
    const { messages, markMessageRead, deleteMessage } = useApp();
    const [success, setSuccess] = useState('');

    const handleMarkRead = async (id) => {
        try {
            await markMessageRead(id);
            setSuccess('Message marked as read');
            setTimeout(() => setSuccess(''), 2000);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this message?')) {
            try {
                await deleteMessage(id);
                setSuccess('Message deleted successfully');
                setTimeout(() => setSuccess(''), 2000);
            } catch (err) {
                console.error(err);
            }
        }
    };

    const unreadMessages = messages.filter((m) => !m.read);
    const readMessages = messages.filter((m) => m.read);

    return (
        <div className="space-y-8">
            <div>
                <span className="cyber-badge mb-2">INBOX // COMMUNICATIONS</span>
                <h1 className="text-3xl font-heading font-bold text-white mb-1">Manage Messages</h1>
                <p className="font-mono text-xs text-cyber-cyan">
                    {unreadMessages.length} UNREAD MESSAGE{unreadMessages.length !== 1 ? 'S' : ''}
                </p>
            </div>

            {success && <Alert type="success" message={success} autoClose />}

            {unreadMessages.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-xl font-heading font-bold text-white">Unread Messages</h2>
                    <div className="space-y-4">
                        {unreadMessages.map((message) => (
                            <Card key={message.id} variant="rgb" hover={false}>
                                <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                                    <div>
                                        <h3 className="font-heading font-bold text-lg text-white">
                                            {message.name}
                                        </h3>
                                        <p className="font-mono text-xs text-cyber-cyan">
                                            {message.email}
                                        </p>
                                        {message.phone && (
                                            <p className="font-mono text-xs text-slate-400">
                                                {message.phone}
                                            </p>
                                        )}
                                        {message.createdAt && (
                                            <p className="font-mono text-[11px] text-slate-500 mt-1">
                                                {new Date(message.createdAt).toLocaleString()}
                                            </p>
                                        )}
                                    </div>
                                    <span className="px-3 py-1 bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan font-mono text-xs rounded-full">
                                        NEW
                                    </span>
                                </div>
                                <p className="text-slate-300 text-sm mb-5 leading-relaxed">
                                    {message.message}
                                </p>
                                <div className="flex flex-wrap gap-2.5">
                                    <Button
                                        variant="primary"
                                        size="sm"
                                        icon={<FaCheckCircle />}
                                        onClick={() => handleMarkRead(message.id)}
                                    >
                                        Mark as Read
                                    </Button>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        icon={<FaTrash />}
                                        onClick={() => handleDelete(message.id)}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {readMessages.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-xl font-heading font-bold text-white">Archived / Read</h2>
                    <div className="space-y-4">
                        {readMessages.map((message) => (
                            <Card key={message.id} hover={false}>
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h3 className="font-heading font-bold text-lg text-white">
                                            {message.name}
                                        </h3>
                                        <p className="font-mono text-xs text-slate-400">
                                            {message.email}
                                        </p>
                                        {message.phone && (
                                            <p className="font-mono text-xs text-slate-500">
                                                {message.phone}
                                            </p>
                                        )}
                                        {message.createdAt && (
                                            <p className="font-mono text-[11px] text-slate-500 mt-1">
                                                {new Date(message.createdAt).toLocaleString()}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                                    {message.message}
                                </p>
                                <Button
                                    variant="danger"
                                    size="sm"
                                    icon={<FaTrash />}
                                    onClick={() => handleDelete(message.id)}
                                >
                                    Delete
                                </Button>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {messages.length === 0 && (
                <Card hover={false} className="text-center py-12">
                    <p className="font-mono text-sm text-slate-500">No messages yet</p>
                </Card>
            )}
        </div>
    );
};

export default ManageMessages;
