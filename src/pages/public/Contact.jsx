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
            areaServed: {
                '@type': 'Country',
                name: 'India',
            },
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
        <div className="bg-obsidian text-slate-100">
            <SEO
                title="Contact Digital Core - Best Web Development & Digital Marketing Agency India | Free Consultation"
                description="Contact Digital Core for professional web development, mobile app development, and digital marketing services in India. Get a free consultation and quote."
                keywords={seoKeywords.getContactPageKeywords()}
                canonicalUrl="https://digitalcore.co.in/contact"
                structuredData={structuredData}
            />
            <PageHeader
                badge="CONNECT // START A PROJECT"
                title="Get In Touch"
                subtitle="Tell us about your vision and our engineering team will respond within 24 hours"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Contact' },
                ]}
            />

            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        {/* Contact Form */}
                        <div className="lg:col-span-7">
                            <Card variant="rgb" hover={false} className="p-7 md:p-9">
                                <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
                                    Send Us a Message
                                </h2>
                                <p className="text-slate-400 text-sm md:text-base mb-8">
                                    Fill out the brief below and we'll follow up with next steps.
                                </p>
                                <ContactForm />
                            </Card>
                        </div>

                        {/* Contact Information */}
                        <div className="lg:col-span-5 space-y-6">
                            <Card hover={false}>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-cyber-cyan/15 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan shrink-0">
                                        <FaEnvelope className="text-lg" />
                                    </div>
                                    <div>
                                        <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-1">
                                            Email
                                        </p>
                                        <p className="text-white font-medium break-all">
                                            {settings.email || 'info@digitalcore.co.in'}
                                        </p>
                                    </div>
                                </div>
                            </Card>

                            <Card hover={false}>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-cyber-violet/15 border border-cyber-violet/30 flex items-center justify-center text-cyber-violet shrink-0">
                                        <FaPhone className="text-lg" />
                                    </div>
                                    <div>
                                        <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-1">
                                            Phone
                                        </p>
                                        <p className="text-white font-medium">
                                            {settings.phone || '+91 00000 00000'}
                                        </p>
                                    </div>
                                </div>
                            </Card>

                            <Card hover={false}>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-cyber-magenta/15 border border-cyber-magenta/30 flex items-center justify-center text-cyber-magenta shrink-0">
                                        <FaMapMarkerAlt className="text-lg" />
                                    </div>
                                    <div>
                                        <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-1">
                                            Office
                                        </p>
                                        <p className="text-white font-medium">
                                            {settings.address || 'India'}
                                        </p>
                                    </div>
                                </div>
                            </Card>

                            {/* Business Hours */}
                            <Card variant="bento" hover={false}>
                                <div className="flex items-center gap-3 mb-4">
                                    <FaClock className="text-cyber-mint" />
                                    <h4 className="font-heading font-bold text-lg text-white">
                                        Operating Hours
                                    </h4>
                                </div>
                                <div className="space-y-3 text-sm font-mono">
                                    <div className="flex justify-between text-slate-300">
                                        <span>Mon – Fri</span>
                                        <span className="text-cyber-cyan">09:00 AM – 06:00 PM</span>
                                    </div>
                                    <div className="flex justify-between text-slate-300">
                                        <span>Saturday</span>
                                        <span className="text-cyber-cyan">10:00 AM – 04:00 PM</span>
                                    </div>
                                    <div className="flex justify-between text-slate-500">
                                        <span>Sunday</span>
                                        <span>Closed</span>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="section-padding bg-obsidian-400/60 border-t border-white/10">
                <div className="container-custom">
                    <div className="text-center mb-8">
                        <span className="cyber-badge mb-3">LOCATION</span>
                        <h2 className="text-3xl font-heading font-bold text-white">Find Us</h2>
                    </div>
                    <div className="rounded-3xl overflow-hidden border border-white/15 shadow-glow-rgb h-96">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019324997679!2d-122.41941708468188!3d37.77492977975903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sSan%20Francisco%2C%20CA%2C%20USA!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Digital Core Location"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
