import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { useApp } from '../../context/AppContext';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import ContactForm from '../../components/forms/ContactForm';
import { SEO } from '../../hooks/useSEO';
import { seoKeywords } from '../../utils/seo-keywords';
import { businessInfo } from '../../data/location-data';
import { generateBreadcrumbSchema } from '../../utils/schema-generator';

const Contact = () => {
    const { settings } = useApp();

    const structuredData = [
        {
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            name: 'DigitalCore',
            image: 'https://digitalcore.co.in/logo.png',
            '@id': 'https://digitalcore.co.in/contact',
            url: 'https://digitalcore.co.in',
            telephone: settings.phone || businessInfo.phone,
            email: settings.email || businessInfo.email,
            address: {
                '@type': 'PostalAddress',
                streetAddress: settings.address || businessInfo.address.streetAddress,
                addressLocality: businessInfo.address.city || 'India',
                addressRegion: businessInfo.address.state || 'India',
                postalCode: businessInfo.address.postalCode || '',
                addressCountry: 'IN',
            },
            geo: {
                '@type': 'GeoCoordinates',
                latitude: businessInfo.geo.latitude,
                longitude: businessInfo.geo.longitude,
            },
            areaServed: { '@type': 'Country', name: 'India' },
            priceRange: '$$',
            paymentAccepted: businessInfo.paymentMethods.join(', '),
            openingHoursSpecification: businessInfo.openingHours,
        },
        {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact DigitalCore',
            description:
                'Get in touch with DigitalCore for professional web development and digital marketing services',
            url: 'https://digitalcore.co.in/contact',
        },
        generateBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Contact', url: '/contact' },
        ]),
    ];

    return (
        <div className="bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100">
            <SEO
                title="Contact Digital Core - Web Development & Digital Agency India"
                description="Contact Digital Core for web development, mobile app development, and product design."
                keywords={seoKeywords.getContactPageKeywords()}
                canonicalUrl="https://digitalcore.co.in/contact"
                structuredData={structuredData}
            />
            <PageHeader
                badge="Contact"
                title="Get In Touch"
                subtitle="Tell us about your project and our team will respond within 24 hours."
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Contact' },
                ]}
            />

            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-7">
                            <Card variant="rgb" hover={false} className="p-7 md:p-9">
                                <h2 className="text-2xl md:text-3xl font-heading font-bold text-zinc-950 dark:text-white mb-2">
                                    Send Us a Message
                                </h2>
                                <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base mb-8">
                                    Share a few details about your goals and timeline.
                                </p>
                                <ContactForm />
                            </Card>
                        </div>

                        <div className="lg:col-span-5 space-y-5">
                            <Card hover={false}>
                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-500/15 border border-brand-200 dark:border-brand-400/25 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
                                        <FaEnvelope />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                                            Email
                                        </p>
                                        <p className="text-zinc-950 dark:text-white font-medium break-all">
                                            {settings.email || 'info@digitalcore.co.in'}
                                        </p>
                                    </div>
                                </div>
                            </Card>

                            <Card hover={false}>
                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-500/15 border border-brand-200 dark:border-brand-400/25 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
                                        <FaPhone />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                                            Phone
                                        </p>
                                        <p className="text-zinc-950 dark:text-white font-medium">
                                            {settings.phone || '+91 00000 00000'}
                                        </p>
                                    </div>
                                </div>
                            </Card>

                            <Card hover={false}>
                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-500/15 border border-brand-200 dark:border-brand-400/25 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
                                        <FaMapMarkerAlt />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                                            Office
                                        </p>
                                        <p className="text-zinc-950 dark:text-white font-medium">
                                            {settings.address || 'India'}
                                        </p>
                                    </div>
                                </div>
                            </Card>

                            <Card hover={false}>
                                <div className="flex items-center gap-3 mb-4">
                                    <FaClock className="text-brand-600 dark:text-brand-400" />
                                    <h4 className="font-heading font-bold text-lg text-zinc-950 dark:text-white">
                                        Business Hours
                                    </h4>
                                </div>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                                        <span>Monday – Friday</span>
                                        <span className="font-semibold text-zinc-950 dark:text-white">
                                            9:00 AM – 6:00 PM
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                                        <span>Saturday</span>
                                        <span className="font-semibold text-zinc-950 dark:text-white">
                                            10:00 AM – 4:00 PM
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-zinc-500">
                                        <span>Sunday</span>
                                        <span>Closed</span>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
