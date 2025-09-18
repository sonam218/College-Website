import React from 'react';
import '../style/Departments.css';
import { Link, Outlet } from 'react-router-dom';


const departments = [
  {
    name: "Computer Science",
    slug: "cse",
    description: "The Department of Computer Science offers programs in software engineering, AI, and cybersecurity.",
    head: "Dr. Aisha Patel",
    email: "cs@college.edu"
  },
  {
    name: "Electrical Engineering",
    slug: "ee",
    description: "Focuses on circuit design, embedded systems, and renewable energy.",
    head: "Dr. Miguel Santiago",
    email: "ee@college.edu"
  },
  {
    name: "Business Administration",
    slug: "ba",
    description: "Blends theory and practice in marketing, finance, and entrepreneurship.",
    head: "Prof. Sarah Johnson",
    email: "ba@college.edu"
  },
  {
    name: "Humanities",
    slug: "humanities",
    description: "Fosters critical thinking through literature, philosophy, and the arts.",
    head: "Dr. Emily Ruan",
    email: "humanities@college.edu"
  }
];

const Departments = () => {
  return (
    <div className="departments-container">
      <h1>Our Departments</h1>
      <div className="department-list">
        {departments.map((dept, index) => (
          <div className="department-card" key={index}>
            <h2><Link to="/cseDepartment">{dept.name}</Link></h2>
            <p>{dept.description}</p>
            <p><strong>Department Head:</strong> {dept.head}</p>
            <p><strong>Contact:</strong> <a href={`mailto:${dept.email}`}>{dept.email}</a></p>
          </div>
        ))}
      </div>
      <Outlet />
    </div>
  );
};

export default Departments;
