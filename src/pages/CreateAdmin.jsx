import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaUserShield, FaLock } from 'react-icons/fa';
import api from '../../src/services/api';
import AmbientBackground from '../components/ui/AmbientBackground';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';

const CreateAdmin = () => {
    const navigate = useNavigate();

    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirm_password: '',
        otp: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleStep1Submit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const res = await api.createAdminStep1({
                username: formData.username,
                email: formData.email,
                password: formData.password,
                confirm_password: formData.confirm_password,
            });

            if (res.success) {
                setStep(2);
                setSuccess('OTP sent to your email. Please verify.');
            }
        } catch (err) {
            setError(err?.response?.data?.error || err?.error || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    const handleStep2Submit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const res = await api.createAdminStep2({
                username: formData.username,
                email: formData.email,
                password: formData.password,
                otp: formData.otp,
            });

            if (res.success) {
                setSuccess('Admin account created successfully!');
                setTimeout(() => navigate('/admin/login'), 2000);
            }
        } catch (err) {
            setError(err?.response?.data?.error || err?.error || 'Invalid OTP');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative bg-obsidian flex items-center justify-center px-4 py-24 overflow-hidden">
            <AmbientBackground variant="hero" />

            <div className="relative z-10 w-full max-w-md rgb-border bg-obsidian-300/90 backdrop-blur-2xl rounded-3xl shadow-glow-rgb p-8">
                <div className="flex flex-col items-center mb-6 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-cyber-cyan/15 border border-cyber-cyan/40 text-cyber-cyan flex items-center justify-center shadow-glow-cyan mb-4">
                        <FaUserShield size={24} />
                    </div>
                    <h2 className="text-2xl font-heading font-bold text-white">
                        Create Admin Account
                    </h2>
                    <p className="font-mono text-xs text-slate-400 mt-1">
                        STEP 0{step} OF 02 // SECURE REGISTRATION
                    </p>
                </div>

                {error && (
                    <div className="mb-4">
                        <Alert type="error" message={error} onClose={() => setError('')} />
                    </div>
                )}
                {success && (
                    <div className="mb-4">
                        <Alert type="success" message={success} dismissible={false} />
                    </div>
                )}

                {step === 1 ? (
                    <form onSubmit={handleStep1Submit} className="space-y-4">
                        <div>
                            <label className="block font-mono text-xs uppercase text-slate-300 mb-1.5">
                                Username
                            </label>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                className="input-field"
                                placeholder="admin_user"
                            />
                        </div>

                        <div>
                            <label className="block font-mono text-xs uppercase text-slate-300 mb-1.5">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="input-field"
                                placeholder="admin@digitalcore.co.in"
                            />
                        </div>

                        <div>
                            <label className="block font-mono text-xs uppercase text-slate-300 mb-1.5">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    className="input-field pr-11"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyber-cyan"
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block font-mono text-xs uppercase text-slate-300 mb-1.5">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="confirm_password"
                                    value={formData.confirm_password}
                                    onChange={handleChange}
                                    required
                                    className="input-field pr-11"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyber-cyan"
                                >
                                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            loading={loading}
                            className="w-full mt-2"
                        >
                            Request OTP
                        </Button>
                    </form>
                ) : (
                    <form onSubmit={handleStep2Submit} className="space-y-5">
                        <div>
                            <label className="block font-mono text-xs uppercase text-slate-300 mb-1.5">
                                Verification OTP
                            </label>
                            <div className="relative">
                                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-cyber-cyan text-sm" />
                                <input
                                    type="text"
                                    name="otp"
                                    value={formData.otp}
                                    onChange={handleChange}
                                    required
                                    className="input-field pl-11 font-mono tracking-widest"
                                    placeholder="Enter 6-digit OTP"
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            loading={loading}
                            className="w-full"
                        >
                            Verify & Create Admin
                        </Button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default CreateAdmin;
