import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';
import AmbientBackground from '../../components/ui/AmbientBackground';
import BrandLogo from '../../components/ui/BrandLogo';
import ThemeToggle from '../../components/ui/ThemeToggle';
import { FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({ email: '', password: '' });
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
        <div className="min-h-screen relative bg-[#FAFAFA] dark:bg-[#09090B] flex items-center justify-center p-4 overflow-hidden">
            <AmbientBackground variant="hero" />

            <div className="relative z-10 max-w-md w-full bg-white dark:bg-zinc-900/90 backdrop-blur-2xl border border-zinc-200 dark:border-white/15 rounded-3xl shadow-elevated p-8">
                <div className="flex items-center justify-between mb-6">
                    <button
                        onClick={() => navigate('/')}
                        className="text-zinc-500 dark:text-zinc-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors inline-flex items-center gap-2 text-xs font-semibold group"
                    >
                        <FaArrowLeft className="group-hover:-translate-x-0.5 transition-transform" />
                        Back to Home
                    </button>
                    <ThemeToggle />
                </div>

                <div className="text-center mb-8 flex flex-col items-center">
                    <BrandLogo size="md" className="mb-4" />
                    <h2 className="text-2xl font-heading font-bold text-zinc-950 dark:text-white">
                        Admin Portal
                    </h2>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
                        Sign in to manage DigitalCore content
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
                            className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 mb-2"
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
                            className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 mb-2"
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
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                            </button>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        variant="rgb"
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
