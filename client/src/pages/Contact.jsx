import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import SuccessMessage from '../components/SuccessMessage';
import ErrorMessage from '../components/ErrorMessage';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Simulate form submission
        setTimeout(() => {
            setSuccess('Thank you for contacting us! We\'ll get back to you within 24 hours.');
            setFormData({ name: '', email: '', subject: '', message: '' });
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="contact-page">
            {/* Hero Section */}
            <section className="contact-hero">
                <div className="container">
                    <h1>Get In Touch</h1>
                    <p className="hero-subtitle">We'd love to hear from you</p>
                </div>
            </section>

            {/* Contact Info & Form */}
            <section className="section container">
                <div className="contact-layout">
                    {/* Contact Information */}
                    <div className="contact-info-section">
                        <h2>Contact Information</h2>
                        <p className="info-subtitle">
                            Have a question or feedback? Reach out to us through any of the following channels.
                        </p>

                        <div className="contact-info-cards">
                            <div className="info-card">
                                <div className="info-icon">
                                    <MapPin size={28} />
                                </div>
                                <div>
                                    <h3>Visit Us</h3>
                                    <p>123 Coffee Street</p>
                                    <p>Bean City, BC 12345</p>
                                    <p>United States</p>
                                </div>
                            </div>

                            <div className="info-card">
                                <div className="info-icon">
                                    <Phone size={28} />
                                </div>
                                <div>
                                    <h3>Call Us</h3>
                                    <p>Main: (555) 123-4567</p>
                                    <p>Support: (555) 123-4568</p>
                                    <p>Fax: (555) 123-4569</p>
                                </div>
                            </div>

                            <div className="info-card">
                                <div className="info-icon">
                                    <Mail size={28} />
                                </div>
                                <div>
                                    <h3>Email Us</h3>
                                    <p>info@coffeeshop.com</p>
                                    <p>support@coffeeshop.com</p>
                                    <p>orders@coffeeshop.com</p>
                                </div>
                            </div>

                            <div className="info-card">
                                <div className="info-icon">
                                    <Clock size={28} />
                                </div>
                                <div>
                                    <h3>Business Hours</h3>
                                    <p>Monday - Friday: 7am - 8pm</p>
                                    <p>Saturday: 8am - 9pm</p>
                                    <p>Sunday: 8am - 7pm</p>
                                </div>
                            </div>
                        </div>

                        {/* Store Locations */}
                        <div className="locations-section">
                            <h3>Our Locations</h3>
                            <div className="locations-grid">
                                <div className="location-card">
                                    <h4>Downtown Flagship Store</h4>
                                    <p>123 Coffee Street, Bean City, BC 12345</p>
                                    <p className="location-hours">Open 7 days a week</p>
                                </div>
                                <div className="location-card">
                                    <h4>Westside Café</h4>
                                    <p>456 Brew Avenue, Bean City, BC 12346</p>
                                    <p className="location-hours">Open 7 days a week</p>
                                </div>
                                <div className="location-card">
                                    <h4>Eastside Roastery</h4>
                                    <p>789 Roast Road, Bean City, BC 12347</p>
                                    <p className="location-hours">Mon-Sat 8am-6pm</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-section">
                        <div className="form-container">
                            <h2>Send Us a Message</h2>
                            <p className="form-subtitle">
                                Fill out the form below and we'll respond as soon as possible.
                            </p>

                            {success && <SuccessMessage message={success} onClose={() => setSuccess('')} />}
                            {error && <ErrorMessage message={error} onClose={() => setError('')} />}

                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-group">
                                    <label>Your Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-input"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-input"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Subject *</label>
                                    <input
                                        type="text"
                                        name="subject"
                                        className="form-input"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="How can we help?"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Message *</label>
                                    <textarea
                                        name="message"
                                        className="form-textarea"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us more about your inquiry..."
                                        rows="6"
                                        required
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>
                                    <Send size={20} />
                                    {loading ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="map-section">
                <div className="map-container">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Coffee Shop Location"
                    ></iframe>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="faq-section section bg-cream">
                <div className="container">
                    <h2 className="text-center mb-xl">Frequently Asked Questions</h2>
                    <div className="faq-grid">
                        <div className="faq-item">
                            <h3>What are your shipping options?</h3>
                            <p>
                                We offer free standard shipping on orders over $50. Express shipping is available for $9.99,
                                with delivery in 2-3 business days.
                            </p>
                        </div>
                        <div className="faq-item">
                            <h3>Do you offer wholesale pricing?</h3>
                            <p>
                                Yes! We work with cafés, restaurants, and businesses of all sizes. Contact us at
                                wholesale@coffeeshop.com for pricing information.
                            </p>
                        </div>
                        <div className="faq-item">
                            <h3>How fresh is your coffee?</h3>
                            <p>
                                We roast to order! Your coffee is roasted within 48 hours of shipment, ensuring maximum
                                freshness. We include the roast date on every bag.
                            </p>
                        </div>
                        <div className="faq-item">
                            <h3>Can I return or exchange products?</h3>
                            <p>
                                We offer a 100% satisfaction guarantee. If you're not happy with your purchase, contact us
                                within 30 days for a full refund or exchange.
                            </p>
                        </div>
                        <div className="faq-item">
                            <h3>Do you have a subscription service?</h3>
                            <p>
                                Yes! Join our coffee subscription and save 15%. Choose your favorite blends and delivery
                                frequency, and we'll ship fresh coffee right to your door.
                            </p>
                        </div>
                        <div className="faq-item">
                            <h3>Are your products organic?</h3>
                            <p>
                                Many of our coffees are certified organic and fair trade. Look for the certification badges
                                on product pages for specific information.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
