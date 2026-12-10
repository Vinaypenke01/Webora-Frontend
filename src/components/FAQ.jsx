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
                <div className="text-center mb-12">
                    <span className="cyber-badge mb-4">FAQ // KNOWLEDGE BASE</span>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
                        {title}
                    </h2>
                </div>
            )}

            <div className="max-w-3xl mx-auto space-y-4">
                {faqs.map((faq, index) => {
                    const isOpen = openIndex === index;
                    return (
                        <div
                            key={index}
                            className={`rounded-2xl border backdrop-blur-xl transition-all duration-300 overflow-hidden ${
                                isOpen
                                    ? 'bg-white/[0.06] border-cyber-cyan/50 shadow-glow-cyan'
                                    : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                            }`}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                                aria-expanded={isOpen}
                                aria-controls={`faq-answer-${index}`}
                            >
                                <div className="flex items-center gap-4 flex-1">
                                    <span className="font-mono text-xs text-cyber-cyan/80 shrink-0">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <h3 className="text-base md:text-lg font-heading font-semibold text-white">
                                        {faq.question}
                                    </h3>
                                </div>
                                <span
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-300 ${
                                        isOpen
                                            ? 'bg-cyber-cyan/20 border-cyber-cyan/50 text-cyber-cyan rotate-180'
                                            : 'bg-white/[0.04] border-white/10 text-slate-400'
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
                                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-5 pt-2 text-slate-300 text-sm md:text-base leading-relaxed border-t border-white/10">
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
