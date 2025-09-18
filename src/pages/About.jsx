import React from 'react';
import '../style/About.css';

const About = () => {
    return (
        <div className="about-page">
            <header className="about-header">
                <h1>About Our College</h1>
                <p>Empowering students to become future leaders and innovators.</p>
            </header>

            <section className="about-section">
                <h2>Our Mission</h2>
                <p>
                    At MGC, our mission is to provide a nurturing and inclusive environment
                    where every student can thrive academically, socially, and emotionally. We focus on
                    holistic education that encourages curiosity, critical thinking, and creativity.
                </p>
            </section>

            <section className="about-section">
                <h2>Our Vision</h2>
                <p>
                    We envision a future where every student becomes a lifelong learner and responsible
                    global citizen. Our school is committed to excellence in education, technology
                    integration, and community partnership.
                </p>
            </section>

            <section className="about-section">
                <h2>Our Values</h2>
                <ul>
                    <li>Integrity and Respect</li>
                    <li>Academic Excellence</li>
                    <li>Diversity and Inclusion</li>
                    <li>Collaboration and Innovation</li>
                </ul>
            </section>

            <section className="about-section">
                <h2>Meet Our Staff</h2>
                <p>
                    Our experienced and passionate educators are dedicated to helping students reach
                    their full potential. We prioritize professional development and continuous improvement.
                </p>
            </section>
        </div>
    );
};

export default About;


