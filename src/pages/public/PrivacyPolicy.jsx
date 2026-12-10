import { motion } from 'framer-motion';
import { FaShieldAlt, FaUserSecret, FaLock, FaDatabase } from 'react-icons/fa';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 pb-20">
            <PageHeader
                badge="LEGAL // DATA SECURITY"
                title="Privacy Policy"
                subtitle="Effective Date: March 18, 2026"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Privacy Policy' },
                ]}
            />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Card hover={false} className="p-8 md:p-12 space-y-8">
                        <div className="flex items-center gap-4 pb-6 border-b border-white/10">
                            <div className="w-14 h-14 bg-cyber-cyan/15 border border-cyber-cyan/30 rounded-2xl flex items-center justify-center text-cyber-cyan shrink-0">
                                <FaShieldAlt size={26} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-heading font-bold text-zinc-950 dark:text-white">
                                    Your Privacy Matters
                                </h2>
                                <p className="font-mono text-xs text-slate-400">
                                    Transparent data handling & encryption standards
                                </p>
                            </div>
                        </div>

                        <div className="space-y-8 text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            <section>
                                <h3 className="text-xl font-heading font-bold text-white mb-3 flex items-center gap-2.5">
                                    <FaUserSecret className="text-cyber-cyan" /> 1. Information We Collect
                                </h3>
                                <p className="mb-3">
                                    We collect information you provide directly to us when you use our
                                    services or provide consent. This includes:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                    <li>
                                        <strong className="text-white">Identity Data:</strong> Full name,
                                        business name.
                                    </li>
                                    <li>
                                        <strong className="text-white">Contact Data:</strong> Email
                                        address, mobile phone number.
                                    </li>
                                    <li>
                                        <strong className="text-white">Usage Data:</strong> Information
                                        about how you use our website and services.
                                    </li>
                                </ul>
                            </section>

                            <section>
                                <h3 className="text-xl font-heading font-bold text-white mb-3 flex items-center gap-2.5">
                                    <FaDatabase className="text-cyber-violet" /> 2. How We Use Your Data
                                </h3>
                                <p className="mb-3">We use the collected data for:</p>
                                <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                    <li>Providing and maintaining our digital services.</li>
                                    <li>Generating and delivering Service Agreement documents.</li>
                                    <li>Notifying you about changes to services or project milestones.</li>
                                    <li>Providing dedicated customer support and communication.</li>
                                </ul>
                            </section>

                            <section>
                                <h3 className="text-xl font-heading font-bold text-white mb-3 flex items-center gap-2.5">
                                    <FaLock className="text-cyber-mint" /> 3. Data Protection & Security
                                </h3>
                                <p className="text-slate-400">
                                    We implement industry-standard security controls to protect your
                                    personal information from unauthorized access, alteration,
                                    disclosure, or destruction.
                                </p>
                            </section>

                            <section>
                                <h3 className="text-xl font-heading font-bold text-white mb-3">
                                    4. Your Rights
                                </h3>
                                <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                    <li>Access and receive a copy of your personal data.</li>
                                    <li>Rectify any inaccurate or incomplete data.</li>
                                    <li>Request deletion of your data when no longer required.</li>
                                </ul>
                            </section>

                            <section>
                                <h3 className="text-xl font-heading font-bold text-white mb-3">
                                    5. Contact Us
                                </h3>
                                <div className="p-5 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30">
                                    <p className="font-heading font-bold text-white">Digital Core</p>
                                    <p className="font-mono text-sm text-cyber-cyan mt-1">
                                        Email: info@digitalcoresolutions.com
                                    </p>
                                </div>
                            </section>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
