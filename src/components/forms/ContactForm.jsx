import { useState } from 'react';
import { validateContactForm } from '../../utils/validation';
import { useApp } from '../../context/AppContext';
import Button from '../ui/Button';
import Alert from '../ui/Alert';

const ContactForm = () => {
    const { addMessage } = useApp();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        phone: '',
        message: '',
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validation = validateContactForm(formData);
        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        setLoading(true);
        try {
            await addMessage(formData);
            setSuccess(true);
            setFormData({ name: '', email: '', subject: '', phone: '', message: '' });
            setTimeout(() => setSuccess(false), 5000);
        } catch {
            setErrors({ submit: 'Failed to send message. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {success && (
                <Alert
                    type="success"
                    message="Thank you for your message! Our team will get back to you within 24 hours."
                    autoClose
                    duration={5000}
                />
            )}

            {errors.submit && (
                <Alert
                    type="error"
                    message={errors.submit}
                    dismissible
                    onClose={() => setErrors((prev) => ({ ...prev, submit: '' }))}
                />
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                    <label
                        htmlFor="name"
                        className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 mb-2"
                    >
                        Name *
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`input-field ${errors.name ? 'border-rose-500' : ''}`}
                        placeholder="Your full name"
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>}
                </div>

                <div>
                    <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 mb-2"
                    >
                        Email *
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`input-field ${errors.email ? 'border-rose-500' : ''}`}
                        placeholder="you@company.com"
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                    <label
                        htmlFor="subject"
                        className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 mb-2"
                    >
                        Subject *
                    </label>
                    <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`input-field ${errors.subject ? 'border-rose-500' : ''}`}
                        placeholder="Web App, Redesign, SEO..."
                    />
                    {errors.subject && (
                        <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.subject}</p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 mb-2"
                    >
                        Phone (Optional)
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`input-field ${errors.phone ? 'border-rose-500' : ''}`}
                        placeholder="+91 98765 43210"
                    />
                    {errors.phone && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.phone}</p>}
                </div>
            </div>

            <div>
                <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 mb-2"
                >
                    Project Brief *
                </label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`input-field resize-none ${errors.message ? 'border-rose-500' : ''}`}
                    placeholder="Tell us about your goals, timeline, and budget..."
                />
                {errors.message && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.message}</p>}
            </div>

            <Button type="submit" variant="rgb" size="lg" loading={loading} className="w-full">
                Send Message
            </Button>
        </form>
    );
};

export default ContactForm;
