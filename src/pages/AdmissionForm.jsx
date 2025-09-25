import React, { useState } from "react";
import "../style/AdmissionForm.css";

const AdmissionForm = () => {
  const baseUrl = "http://127.0.0.1:8000/api/";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone_number: "",
    gender: "",
    branch: "",
    marks: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);

    try {
      const response = await fetch(`${baseUrl}admission/create/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Success:", data);
        alert("Form submitted successfully!");

        // Reset form after success
        setFormData({
          name: "",
          email: "",
          phone_number: "",
          gender: "",
          branch: "",
          marks: "",
        });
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
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>Engineering College Admission Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <br />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br />

        <label>Phone:</label>
        <input
          type="tel"
          name="phone_number"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <br />

        <label>Gender:</label>
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <br />

        <label>Branch:</label>
        <select
          name="branch"
          value={formData.branch}
          onChange={handleChange}
          required
        >
          <option value="">Select Branch</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Mechanical">Mechanical</option>
          <option value="Civil">Civil</option>
          <option value="Electrical">Electrical</option>
          <option value="Electronics">Electronics</option>
        </select>
        <br />

        <label>12th Marks (%):</label>
        <input
          type="number"
          name="marks"
          value={formData.marks}
          onChange={handleChange}
          required
          min="0"
          max="100"
        />
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AdmissionForm;
