import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';
import AmbientBackground from '../../components/ui/AmbientBackground';
import { FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa';
import logo from '../../assets/logo.png';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await login(formData);
            navigate('/admin/dashboard');
        } catch {
            setError('Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative bg-obsidian flex items-center justify-center p-4 overflow-hidden">
            <AmbientBackground variant="hero" />

            <div className="relative z-10 max-w-md w-full rgb-border bg-obsidian-300/90 backdrop-blur-2xl rounded-3xl shadow-glow-rgb p-8">
                <button
                    onClick={() => navigate('/')}
                    className="mb-6 text-slate-400 hover:text-cyber-cyan transition-colors inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider group"
                >
                    <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                    Back to Home
                </button>

                <div className="text-center mb-8">
                    <img
                        src={logo}
                        alt="Digital Core"
                        className="h-14 mx-auto mb-4 brightness-110"
                    />
                    <span className="cyber-badge mb-3">AUTHORIZED ACCESS</span>
                    <h2 className="text-3xl font-heading font-bold text-white">Admin Console</h2>
                    <p className="text-slate-400 text-sm mt-1.5">
                        Authenticate to manage DigitalCore systems
                    </p>
                </div>

                {error && (
                    <div className="mb-6">
                        <Alert
                            type="error"
                            message={error}
                            dismissible
                            onClose={() => setError('')}
                        />
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label
                            htmlFor="email"
                            className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
                        >
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="admin@digitalcore.com"
                            required
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
                        >
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="input-field pr-12"
                                placeholder="••••••••"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyber-cyan transition-colors"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                            </button>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        loading={loading}
                        className="w-full"
                    >
                        Sign In
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default Login;
