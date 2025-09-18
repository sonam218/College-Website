import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import '../style/Admissions.css';

const CollegeAdmission = () => {
    return (
        <div className="college-admission">
            <header className="admission-hero">
                <h1>College Admission</h1>
                <p>Start your journey to academic and professional excellence.</p>
                <Link to="/admissionForm" className="apply-button">Apply </Link>
                
            </header>

            <section className="admission-section">
                <h2>Why Choose Our College?</h2>
                <p>
                    Our college offers an enriching academic experience led by renowned faculty,
                    cutting-edge facilities, and a diverse student community. Join a legacy of leaders,
                    innovators, and changemakers.
                </p>
            </section>

            <section className="admission-section">
                <h2>Admission Requirements</h2>
                <ul>
                    <li>Completed Online Application Form</li>
                    <li>High School Transcripts</li>
                    <li>Minimum GPA: 3.0 (varies by program)</li>
                    <li>Personal Statement (500–750 words)</li>
                    <li>Letters of Recommendation (2 required)</li>
                    <li>Proof of English Proficiency (for international students)</li>
                </ul>
            </section>

            <section className="admission-section">
                <h2>Important Dates</h2>
                <ul>
                    <li><strong>Application Opens:</strong> August 1, 2025</li>
                    <li><strong>Priority Deadline:</strong> December 15, 2025</li>
                    <li><strong>Regular Deadline:</strong> March 1, 2026</li>
                    <li><strong>Decision Release:</strong> April 15, 2026</li>
                </ul>
            </section>

            <section className="admission-section contact-info">
                <h2>Contact Admissions</h2>
                <p>Email: <a href="mailto:admissions@college.edu">admissions@college.edu</a></p>
                <p>Phone: +1 (555) 123-4567</p>
                <p>Office Hours: Mon–Fri, 9:00 AM – 5:00 PM</p>
            </section>
            <Outlet/>
        </div>
    );
};

export default CollegeAdmission;
