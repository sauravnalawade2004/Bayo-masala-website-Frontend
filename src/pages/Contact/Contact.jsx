import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [submitError, setSubmitError] = React.useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitError(null);
        try {
            const payload = { name: formData.name, email: formData.email, message: formData.message };
            // lazy-import API to avoid circular imports
            const { createContact } = await import('../../api');
            const res = await createContact(payload);
            console.log('Contact response', res);
            alert('Thank you for your message! We will get back to you soon.');
            setFormData({ name: '', email: '', message: '' });
        } catch (err) {
            console.error('Contact submit error', err);
            setSubmitError(err.message || JSON.stringify(err));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="contact-page">
            <div className="contact-container">
                <div className="contact-header">
                    <h1>Contact Us</h1>
                    <p>Get in touch with Bayo Masala for your spice needs</p>
                </div>

                <div className="contact-content">
                    {/* Contact Information */}
                    <div className="contact-info">
                        <h2>Get In Touch</h2>

                        <div className="contact-details">
                            <div className="contact-item">
                                <div className="contact-icon">📞</div>
                                <div className="contact-text">
                                    <h3>Phone</h3>
                                    <p>+91 98765 43210</p>
                                    <p>+91 98765 43211</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="contact-icon">✉️</div>
                                <div className="contact-text">
                                    <h3>Email</h3>
                                    <p>info@bayomasala.com</p>
                                    <p>sales@bayomasala.com</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="contact-icon">🏢</div>
                                <div className="contact-text">
                                    <h3>Office Address</h3>
                                    <p>123 Spice Market Road</p>
                                    <p>Commercial Complex, Sector 15</p>
                                    <p>Mumbai, Maharashtra - 400001</p>
                                    <p>India</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="contact-icon">🏭</div>
                                <div className="contact-text">
                                    <h3>Factory Address</h3>
                                    <p>Industrial Area, Plot No. 45</p>
                                    <p>MIDC, Andheri East</p>
                                    <p>Mumbai, Maharashtra - 400093</p>
                                    <p>India</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-section">
                        <h2>Send us a Message</h2>
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-group">
                                <label htmlFor="name">Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Your full name"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    rows="5"
                                    placeholder="Tell us how we can help you..."
                                ></textarea>
                            </div>

                            <button type="submit" className="submit-btn" disabled={isSubmitting}>
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                            {submitError && <p style={{ color: 'red', marginTop: '10px' }}>{submitError}</p>}
                        </form>
                    </div>
                </div>

                {/* Map Section */}
                <div className="map-section">
                    <h2>Find Us</h2>
                    <div className="map-container">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609951506!2d72.74109995700002!3d19.082522299999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1703123456789!5m2!1sen!2sin"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Bayo Masala Location"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
