import React, { useState } from 'react';
import '../style/Contact.css'

const Contact = () => {
    const baseUrl = "http://127.0.0.1:8000/api/";
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async(e) => {
        e.preventDefault();

        // Simulate form submission
        console.log('Submitted:', formData);
        setSubmitted(true);
        try {
            const response = await fetch(`${baseUrl}contact/create/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            if (response.ok) {
                const data = await response.json();
                console.log("Success:", data);
                alert("Message sent successfully!");

            // Reset form
            setFormData({ name: '', email: '', message: '' });

            } else {
                console.error("Error submitting form", response.statusText);
                alert("Error submitting form");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error submitting form");
        }
    };

    return (
        <div className="contact-page">
            <h1>Contact Us</h1>

            <div className="contact-grid">
                <div className="contact-info">
                    <h2>College Address</h2>
                    <p>XYZ College of Science and Technology</p>
                    <p>123 College Avenue, Cityville, State, 12345</p>
                    <p><strong>Email:</strong> info@xyzcollege.edu</p>
                    <p><strong>Phone:</strong> +1 (555) 123-4567</p>

                    <div className="map-container">
                        <iframe
                            title="College Map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509707!2d144.95373531590403!3d-37.8162797420218!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f3f3f3f3%3A0x5045675218ce6e0!2sUniversity%20of%20Example!5e0!3m2!1sen!2sin!4v1615128318439!5m2!1sen!2sin"
                            width="100%"
                            height="250"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>

                <div className="contact-form">
                    {submitted ? (
                        <div className="thank-you">
                            <h2>Thank you!</h2>
                            <p>Your message has been received. We'll get back to you shortly.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Message *</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    required
                                ></textarea>
                            </div>

                            <button type="submit">Send Message</button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Contact;
