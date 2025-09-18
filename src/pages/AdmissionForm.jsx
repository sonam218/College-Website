import React, { useState } from 'react';
import '../style/AdmissionForm.css';

const AdmissionForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    gender: '',
    branch: '',
    marks: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);

    // Optionally clear form
    setFormData({
      name: '',
      email: '',
      phone: '',
      gender: '',
      branch: '',
      marks: ''
    });
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>Engineering College Admission Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required /><br />

        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required /><br />

        <label>Phone:</label>
        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required /><br />

        <label>Gender:</label>
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select><br />

        <label>Branch:</label>
        <select name="branch" value={formData.branch} onChange={handleChange} required>
          <option value="">Select Branch</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Mechanical">Mechanical</option>
          <option value="Civil">Civil</option>
          <option value="Electrical">Electrical</option>
          <option value="Electronics">Electronics</option>
        </select><br />

        <label>12th Marks (%):</label>
        <input type="number" name="marks" value={formData.marks} onChange={handleChange} required min="0" max="100" /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AdmissionForm;
