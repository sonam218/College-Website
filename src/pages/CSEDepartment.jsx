import React from 'react';
import '../style/CSEDepartment.css';

const CSEDepartment = () => {
  return (
    <div className="cse-department">
      <h2>Department of Computer Science & Engineering</h2>
      <p>
        The CSE department provides a strong foundation in algorithms, data structures, AI, machine learning, and software engineering.
        Students gain hands-on experience through modern labs and real-world projects.
      </p>

      <h3>Programs Offered:</h3>
      <ul>
        <li>B.Tech in Computer Science & Engineering</li>
        <li>M.Tech in Artificial Intelligence</li>
        <li>Ph.D. in Computer Science</li>
      </ul>

      <h3>Facilities:</h3>
      <ul>
        <li>AI & ML Lab</li>
        <li>Cybersecurity Lab</li>
        <li>Software Development & Project Labs</li>
      </ul>

      <h3>Contact:</h3>
      <p>Email: <a href="mailto:cs@college.edu">cs@college.edu</a></p>
      <p>Office: Room 202, Tech Block</p>
    </div>
  );
};

export default CSEDepartment;
