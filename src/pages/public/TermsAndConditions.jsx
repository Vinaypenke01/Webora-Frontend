import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import ConsentModal from '../../components/ui/ConsentModal';
import Alert from '../../components/ui/Alert';

const TermsAndConditions = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSuccess = () => {
        setShowSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => setShowSuccess(false), 8000);
    };

    const sections = [
        {
            title: '1. DEFINITIONS',
            items: [
                'Services: Website design, development, deployment, and maintenance',
                'Deliverables: All outputs provided to the client',
                'Maintenance Period: 1 year from deployment',
            ],
        },
        {
            title: '2. SCOPE OF SERVICES',
            items: [
                'Website design & development as agreed',
                'Any extra work is considered Additional Services (extra cost)',
            ],
        },
        {
            title: '3. PROJECT DELIVERY',
            items: [
                'Project is accepted when deployed or approved by client',
                'All changes must be requested before final deployment',
            ],
        },
        {
            title: '4. MAINTENANCE',
            items: [
                '1 year free maintenance from deployment',
                'Includes bug fixes, minor updates, and UI improvements',
            ],
        },
        {
            title: '5. CHANGE REQUEST POLICY',
            items: [
                '1 request allowed per month',
                'Only minor changes included',
                'Major features will cost extra',
            ],
        },
        {
            title: '6. TURNAROUND TIME',
            items: ['2–5 business days for minor fixes or updates'],
        },
        {
            title: '7. INTELLECTUAL PROPERTY',
            items: [
                'Ownership transferred after full payment',
                'Digital Core can showcase work in portfolio',
            ],
        },
        {
            title: '8. CONFIDENTIALITY',
            items: [
                'All data must be kept confidential',
                'No sharing without prior permission',
            ],
        },
        {
            title: '9. LIMITATION OF LIABILITY',
            items: [
                'No liability for indirect damages',
                'Maximum liability = fees paid',
            ],
        },
        {
            title: '10. TERMINATION',
            items: [
                '15 days notice required to terminate',
                'Client must pay for completed work',
            ],
        },
        {
            title: '11. GOVERNING LAW',
            items: ['Governed by laws of India'],
        },
        {
            title: '12. DATA PRIVACY & CONSENT',
            items: [
                'Client data is collected for service purposes only',
                'Data is stored securely',
                'No misuse of information',
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 pb-20">
            <PageHeader
                badge="LEGAL // SERVICE AGREEMENT"
                title="Terms and Conditions"
                subtitle="Please read our service agreement terms carefully before proceeding."
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Terms & Conditions' },
                ]}
            />

            <div className="max-w-4xl mx-auto px-4 mt-12">
                {showSuccess && (
                    <div className="mb-8">
                        <Alert
                            type="success"
                            message="Thank you! Your consent has been recorded successfully. Our team will review it shortly."
                        />
                    </div>
                )}

                <Card hover={false} className="p-8 md:p-12 space-y-8">
                    {sections.map((section, idx) => (
                        <section
                            key={idx}
                            className="pb-6 border-b border-zinc-200 dark:border-white/10 last:border-b-0 last:pb-0"
                        >
                            <h2 className="text-xl font-heading font-bold text-zinc-950 dark:text-white mb-3 flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-brand-600 dark:bg-brand-400" />
                                <span>{section.title}</span>
                            </h2>
                            <ul className="list-disc pl-8 text-zinc-600 dark:text-zinc-300 space-y-2 text-sm md:text-base">
                                {section.items.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    ))}

                    {/* Consent CTA */}
                    <div className="pt-8 border-t border-zinc-200 dark:border-white/10 flex flex-col items-center text-center">
                        <span className="cyber-badge mb-3">Digital Agreement</span>
                        <h3 className="text-2xl font-heading font-bold text-zinc-950 dark:text-white mb-3">
                            Ready to proceed?
                        </h3>
                        <p className="text-zinc-600 dark:text-zinc-400 mb-7 max-w-md text-sm md:text-base">
                            Provide your details and formal consent to accept these terms and
                            initiate onboarding.
                        </p>
                        <Button
                            variant="rgb"
                            size="lg"
                            onClick={() => setIsModalOpen(true)}
                            className="px-10"
                        >
                            Accept & Consent
                        </Button>
                    </div>
                </Card>
            </div>

            <ConsentModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={handleSuccess}
            />
        </div>
    );
};

export default TermsAndConditions;
