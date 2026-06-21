import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <div className="about-container">
                <div className="about-header">
                    <h1>About Bayo Masala</h1>
                    <p className="about-subtitle">Bringing authentic flavors to your kitchen since 1995</p>
                </div>

                <div className="about-content">
                    <section className="about-section">
                        <h2>Our Story</h2>
                        <p>
                            Bayo Masala was founded with a simple mission: to provide the finest quality spices and masalas
                            that capture the authentic flavors of traditional Indian cuisine. What started as a small family
                            business has grown into a trusted brand known for its commitment to quality, purity, and taste.
                        </p>
                        <p>
                            For over two decades, we have been sourcing the best ingredients from trusted farmers and
                            processing them using traditional methods combined with modern technology to ensure freshness
                            and authenticity in every product.
                        </p>
                    </section>

                    <section className="about-section">
                        <h2>Quality & Sourcing</h2>
                        <p>
                            We believe that great food starts with great ingredients. That's why we source our spices directly
                            from farmers who follow sustainable farming practices. Our turmeric comes from the fertile lands
                            of Rajasthan, our chillies from Kashmir, and our coriander from the finest farms in Gujarat.
                        </p>
                        <p>
                            Each batch undergoes rigorous quality testing to ensure purity, freshness, and the perfect balance
                            of flavors. We never compromise on quality, and this commitment has earned us the trust of
                            thousands of customers across the region.
                        </p>
                    </section>

                    <section className="about-section">
                        <h2>Our Mission</h2>
                        <p>
                            To be your trusted partner in creating memorable meals by providing premium quality spices that
                            enhance the natural flavors of your ingredients. We strive to preserve traditional spice-blending
                            techniques while making authentic flavors accessible to every kitchen.
                        </p>
                    </section>

                    <section className="about-section">
                        <h2>Our Values</h2>
                        <div className="values-grid">
                            <div className="value-item">
                                <h3>Purity</h3>
                                <p>100% pure spices with no artificial colors, flavors, or preservatives</p>
                            </div>
                            <div className="value-item">
                                <h3>Authenticity</h3>
                                <p>Traditional recipes and blending techniques passed down through generations</p>
                            </div>
                            <div className="value-item">
                                <h3>Quality</h3>
                                <p>Rigorous testing and quality control at every stage of production</p>
                            </div>
                            <div className="value-item">
                                <h3>Sustainability</h3>
                                <p>Supporting local farmers and sustainable farming practices</p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default About;
