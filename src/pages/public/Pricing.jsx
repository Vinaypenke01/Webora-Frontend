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
            answer: 'Each plan includes UI/UX design, full-stack development, QA testing, and cloud deployment, plus documentation and onboarding.',
        },
        {
            question: 'Can I upgrade my plan later?',
            answer: 'Yes. You can upgrade at any time and we credit your existing investment toward the new tier.',
        },
        {
            question: 'Do you offer milestone payment schedules?',
            answer: 'Yes, typically 50% upfront and 50% upon production launch.',
        },
        {
            question: 'What if I need custom enterprise features?',
            answer: 'Our Custom tier is built for unique integrations, custom workflows, and dedicated SLAs.',
        },
    ];

    return (
        <div className="bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100">
            <PageHeader
                badge="Pricing"
                title="Transparent Pricing"
                subtitle="Simple, predictable plans crafted for startups, growing brands, and enterprises."
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Pricing' },
                ]}
            />

            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-6xl mx-auto items-stretch">
                        {activePlans.map((plan, idx) => (
                            <Reveal key={plan.id} delay={idx * 0.07} className="h-full">
                                <Card
                                    variant={plan.popular ? 'rgb' : 'bento'}
                                    className={`h-full flex flex-col justify-between ${
                                        plan.popular ? 'ring-2 ring-brand-600/30 dark:ring-brand-400/30' : ''
                                    }`}
                                >
                                    <div>
                                        {plan.popular && (
                                            <div className="mb-4 text-center">
                                                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-brand-600 text-white text-xs font-semibold">
                                                    Most Popular
                                                </span>
                                            </div>
                                        )}

                                        <div className="text-center mb-7">
                                            <h3 className="text-2xl font-heading font-bold text-zinc-950 dark:text-white mb-2">
                                                {plan.name}
                                            </h3>
                                            <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-5">
                                                {plan.description}
                                            </p>
                                            <div className="text-4xl font-heading font-extrabold text-zinc-950 dark:text-white mb-2">
                                                {plan.price === "Let's Talk"
                                                    ? plan.price
                                                    : `₹${plan.price}/Year`}
                                            </div>
                                            {plan.price !== "Let's Talk" && (
                                                <span className="inline-block text-xs font-medium text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-500/15 border border-brand-200 dark:border-brand-400/25 px-3 py-1 rounded-full">
                                                    Billed annually
                                                </span>
                                            )}
                                        </div>

                                        <ul className="space-y-3 mb-8">
                                            {(plan.features || []).map((feature, index) => (
                                                <li
                                                    key={index}
                                                    className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300"
                                                >
                                                    <span className="w-5 h-5 rounded-md bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/25 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                                                        <FaCheck className="text-[10px]" />
                                                    </span>
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <Link to="/contact" className="w-full block">
                                        <Button
                                            variant={plan.popular ? 'rgb' : 'secondary'}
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

                    <p className="mt-10 text-center text-xs text-zinc-500 dark:text-zinc-400">
                        * Note: Domain registration charges are not included in the above plans.
                    </p>
                </div>
            </section>

            <section className="section-padding bg-zinc-100/70 dark:bg-zinc-950/70 border-y border-zinc-200/80 dark:border-white/10">
                <div className="container-custom">
                    <FAQ faqs={pricingFaqs} title="Pricing Questions" />
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom">
                    <div className="rounded-3xl bg-zinc-950 dark:bg-zinc-900 border border-zinc-800 dark:border-white/15 p-10 md:p-14 text-center shadow-elevated">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                            Not Sure Which Plan Is Right?
                        </h2>
                        <p className="text-zinc-400 text-base md:text-lg mb-8 max-w-2xl mx-auto">
                            Let's discuss your requirements and design a custom engagement model.
                        </p>
                        <Link to="/contact">
                            <Button
                                variant="rgb"
                                size="lg"
                                icon={<FaArrowRight className="text-xs" />}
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
