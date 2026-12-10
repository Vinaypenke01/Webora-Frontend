import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FaCheck, FaArrowRight } from 'react-icons/fa';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import FAQ from '../../components/FAQ';
import Reveal from '../../components/ui/Reveal';

const Pricing = () => {
    const { pricingPlans } = useApp();

    const activePlans = (pricingPlans || [])
        .filter((p) => p.active !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    const pricingFaqs = [
        {
            question: "What's included in the pricing?",
            answer: 'Each plan includes UI/UX design, full-stack development, QA testing, and cloud deployment. We also provide onboarding and documentation for your team.',
        },
        {
            question: 'Can I upgrade my plan later?',
            answer: "Absolutely! You can upgrade your plan at any time and we'll credit your previous payment toward the upgraded tier.",
        },
        {
            question: 'Do you offer flexible payment milestones?',
            answer: 'Yes, we offer milestone-based billing — typically 50% upfront and 50% upon production launch.',
        },
        {
            question: 'What if I need custom enterprise features?',
            answer: 'Our Custom tier is engineered for unique product requirements, third-party integrations, and dedicated SLAs.',
        },
    ];

    return (
        <div className="bg-obsidian text-slate-100">
            <PageHeader
                badge="TRANSPARENT PLANS"
                title="Transparent Pricing"
                subtitle="Choose the perfect engineering plan tailored to your project scale"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Pricing' },
                ]}
            />

            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
                        {activePlans.map((plan, idx) => (
                            <Reveal key={plan.id} delay={idx * 0.08} className="h-full">
                                <Card
                                    variant={plan.popular ? 'rgb' : 'bento'}
                                    className={`h-full flex flex-col justify-between ${
                                        plan.popular ? 'md:scale-[1.03] shadow-glow-rgb' : ''
                                    }`}
                                >
                                    <div>
                                        {plan.popular && (
                                            <div className="mb-4 text-center">
                                                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-cyber-cyan via-cyber-indigo to-cyber-magenta text-white font-mono text-xs font-bold uppercase tracking-wider shadow-glow-rgb">
                                                    ★ Most Popular
                                                </span>
                                            </div>
                                        )}

                                        <div className="text-center mb-7">
                                            <h3 className="text-2xl font-heading font-bold text-white mb-2">
                                                {plan.name}
                                            </h3>
                                            <p className="text-slate-400 text-sm mb-5">
                                                {plan.description}
                                            </p>
                                            <div className="text-4xl font-heading font-bold text-rgb-gradient mb-2">
                                                {plan.price === "Let's Talk"
                                                    ? plan.price
                                                    : `₹${plan.price}/Year`}
                                            </div>
                                            {plan.price !== "Let's Talk" && (
                                                <span className="inline-block font-mono text-[11px] uppercase tracking-wider text-cyber-cyan bg-cyber-cyan/10 border border-cyber-cyan/30 px-3 py-1 rounded-full">
                                                    Billed annually
                                                </span>
                                            )}
                                        </div>

                                        <ul className="space-y-3 mb-8">
                                            {(plan.features || []).map((feature, index) => (
                                                <li
                                                    key={index}
                                                    className="flex items-start gap-3 text-sm text-slate-300"
                                                >
                                                    <span className="w-5 h-5 rounded-md bg-cyber-mint/15 border border-cyber-mint/30 flex items-center justify-center text-cyber-mint shrink-0 mt-0.5">
                                                        <FaCheck className="text-[10px]" />
                                                    </span>
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <Link to="/contact" className="w-full block">
                                        <Button
                                            variant={plan.popular ? 'primary' : 'glass'}
                                            className="w-full"
                                            size="lg"
                                        >
                                            {plan.price === "Let's Talk"
                                                ? 'Contact Us'
                                                : 'Get Started'}
                                        </Button>
                                    </Link>
                                </Card>
                            </Reveal>
                        ))}
                    </div>

                    <p className="mt-10 text-center font-mono text-xs text-slate-400">
                        * Note: Domain registration charges are not included in the above plans.
                    </p>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section-padding bg-obsidian-400/60 border-y border-white/10">
                <div className="container-custom">
                    <FAQ faqs={pricingFaqs} title="Pricing Questions" />
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="rgb-border rounded-3xl bg-obsidian-300/90 p-10 md:p-14 text-center shadow-glow-rgb">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                            Not Sure Which Plan Is Right?
                        </h2>
                        <p className="text-slate-300 text-base md:text-lg mb-8 max-w-2xl mx-auto">
                            Let's discuss your requirements and design a custom engagement model.
                        </p>
                        <Link to="/contact">
                            <Button
                                variant="primary"
                                size="lg"
                                icon={<FaArrowRight />}
                                iconPosition="right"
                            >
                                Schedule a Free Consultation
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Pricing;
