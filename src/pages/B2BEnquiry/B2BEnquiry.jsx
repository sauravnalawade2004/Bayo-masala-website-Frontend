import React, { useState } from 'react';
import './B2BEnquiry.css';

const B2BEnquiry = () => {
    const [formData, setFormData] = useState({
        companyName: '',
        businessType: '',
        contactName: '',
        email: '',
        phone: '',
        productsInterested: '',
        orderQuantity: '',
        message: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitError(null);
        try {
            const payload = {
                companyName: formData.companyName,
                businessType: formData.businessType,
                contactName: formData.contactName,
                contactPersonName: formData.contactName,
                contactNumber: formData.phone,
                phone: formData.phone,
                email: formData.email,
                productsInterested: formData.productsInterested,
                productsInterestedIn: formData.productsInterested,
                orderQuantity: formData.orderQuantity,
                quantityRequired: formData.orderQuantity,
                message: formData.message
            };
            const { createB2bEnquiry } = await import('../../api');
            const res = await createB2bEnquiry(payload);
            console.log('B2B enquiry response', res);
            alert('Thank you for your enquiry! Our business development team will contact you within 24 hours.');
            setFormData({
                companyName: '',
                businessType: '',
                contactName: '',
                email: '',
                phone: '',
                productsInterested: '',
                orderQuantity: '',
                message: ''
            });
        } catch (err) {
            console.error('B2B submit error', err);
            setSubmitError(err.message || JSON.stringify(err));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="b2b-enquiry-page">
            <div className="b2b-enquiry-container">
                <div className="b2b-enquiry-header">
                    <h1>B2B / Bulk Order Enquiry</h1>
                    <p>Connect with us for bulk supplies, partnerships, and wholesale opportunities for businesses, retailers, and organizations</p>
                </div>

                <div className="b2b-enquiry-content">
                    <div className="enquiry-form-section">
                        <h2>Submit Your Enquiry</h2>
                        <form onSubmit={handleSubmit} className="enquiry-form">

                            {/* Company Details */}
                            <div className="form-section">
                                <h3>Company Details</h3>

                                <div className="form-group">
                                    <label htmlFor="companyName">Company / Organization Name *</label>
                                    <input
                                        type="text"
                                        id="companyName"
                                        name="companyName"
                                        value={formData.companyName}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter your company name"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="businessType">Business Type *</label>
                                    <select
                                        id="businessType"
                                        name="businessType"
                                        value={formData.businessType}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="">Select business type</option>
                                        <option value="retailer">Retailer</option>
                                        <option value="distributor">Distributor</option>
                                        <option value="hotel-restaurant">Hotel / Restaurant</option>
                                        <option value="wholesaler">Wholesaler</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>

                            {/* Contact Person Details */}
                            <div className="form-section">
                                <h3>Contact Person Details</h3>

                                <div className="form-group">
                                    <label htmlFor="contactName">Contact Person Name *</label>
                                    <input
                                        type="text"
                                        id="contactName"
                                        name="contactName"
                                        value={formData.contactName}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter contact person name"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="your.email@company.com"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number *</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="+91 XXXXX XXXXX"
                                    />
                                </div>
                            </div>

                            {/* Enquiry Details */}
                            <div className="form-section">
                                <h3>Enquiry Details</h3>

                                <div className="form-group">
                                    <label htmlFor="productsInterested">Products Interested In</label>
                                    <textarea
                                        id="productsInterested"
                                        name="productsInterested"
                                        value={formData.productsInterested}
                                        onChange={handleInputChange}
                                        rows="3"
                                        placeholder="e.g., Turmeric Powder (500gm), Garam Masala (1kg), Red Chilli Powder (250gm), etc."
                                    ></textarea>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="orderQuantity">Expected Order Quantity</label>
                                    <input
                                        type="text"
                                        id="orderQuantity"
                                        name="orderQuantity"
                                        value={formData.orderQuantity}
                                        onChange={handleInputChange}
                                        placeholder="e.g., 50kg turmeric, 25kg garam masala per month"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Message / Requirements</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        rows="4"
                                        placeholder="Please share any specific requirements, partnership interests, or additional information..."
                                    ></textarea>
                                </div>
                            </div>

                            <button type="submit" className="submit-btn" disabled={isSubmitting}>
                                {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                            </button>
                            {submitError && <p style={{ color: 'red', marginTop: '10px' }}>{submitError}</p>}
                        </form>
                    </div>

                    <div className="enquiry-info">
                        <h2>Why Choose Bayo Masala for B2B?</h2>

                        <div className="info-points">
                            <div className="info-item">
                                <div className="info-icon">🏭</div>
                                <div className="info-text">
                                    <h4>Quality Assured</h4>
                                    <p>Premium quality spices with consistent standards for bulk orders</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">🚚</div>
                                <div className="info-text">
                                    <h4>Reliable Supply</h4>
                                    <p>Timely delivery and consistent supply chain management</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">💼</div>
                                <div className="info-text">
                                    <h4>Custom Packaging</h4>
                                    <p>Branded packaging options available for retailers and distributors</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">🤝</div>
                                <div className="info-text">
                                    <h4>Partnership Support</h4>
                                    <p>Dedicated business development team for long-term partnerships</p>
                                </div>
                            </div>
                        </div>

                        <div className="contact-info">
                            <h3>Get in Touch</h3>
                            <p>For urgent enquiries or direct consultation:</p>
                            <p><strong>Phone:</strong> +91 98765 43210</p>
                            <p><strong>Email:</strong> b2b@bayomasala.com</p>
                            <p><strong>Business Hours:</strong> Mon-Sat, 9:00 AM - 6:00 PM</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default B2BEnquiry;