import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { generateFAQSchema } from '../utils/schema-generator';

const FAQ = ({ faqs, title = 'Frequently Asked Questions', className = '' }) => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const faqSchema = generateFAQSchema(faqs);

    return (
        <div className={`faq-section ${className}`}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            {title && (
                <div className="text-center mb-10">
                    <span className="cyber-badge mb-3">FAQ</span>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-zinc-950 dark:text-white">
                        {title}
                    </h2>
                </div>
            )}

            <div className="max-w-3xl mx-auto space-y-3">
                {faqs.map((faq, index) => {
                    const isOpen = openIndex === index;
                    return (
                        <div
                            key={index}
                            className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                                isOpen
                                    ? 'bg-white dark:bg-zinc-900 border-brand-500/40 shadow-soft'
                                    : 'bg-white/80 dark:bg-zinc-900/50 border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/20'
                            }`}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                                aria-expanded={isOpen}
                                aria-controls={`faq-answer-${index}`}
                            >
                                <h3 className="text-base md:text-lg font-heading font-semibold text-zinc-950 dark:text-white flex-1">
                                    {faq.question}
                                </h3>
                                <span
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-200 ${
                                        isOpen
                                            ? 'bg-brand-50 dark:bg-brand-500/15 border-brand-200 dark:border-brand-400/30 text-brand-600 dark:text-brand-400 rotate-180'
                                            : 'bg-zinc-100 dark:bg-white/[0.04] border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-zinc-400'
                                    }`}
                                >
                                    <FaChevronDown className="text-xs" />
                                </span>
                            </button>

                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        id={`faq-answer-${index}`}
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-5 pt-2 text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed border-t border-zinc-100 dark:border-white/10">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default FAQ;
