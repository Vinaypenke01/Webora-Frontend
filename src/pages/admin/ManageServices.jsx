import { useState } from 'react';
import Card from '../../components/ui/Card';
import Alert from '../../components/ui/Alert';
import { FaTools } from 'react-icons/fa';

const ManageServices = () => {
    const [success] = useState('');

    return (
        <div className="space-y-6">
            <div>
                <span className="cyber-badge mb-2">MODULE // SERVICES</span>
                <h1 className="text-3xl font-heading font-bold text-white mb-1">
                    Manage Services
                </h1>
                <p className="text-slate-400 text-sm">
                    Dynamic service management module coming soon.
                </p>
            </div>
            {success && <Alert type="success" message={success} />}
            <Card hover={false} className="text-center py-14">
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-cyber-cyan/15 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan">
                    <FaTools className="text-2xl" />
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-2">
                    Services Configured Statically
                </h3>
                <p className="text-slate-400 text-sm max-w-md mx-auto">
                    Service entries are currently loaded from static data and will be connected to
                    the backend API in a future update.
                </p>
            </Card>
        </div>
    );
};

export default ManageServices;
