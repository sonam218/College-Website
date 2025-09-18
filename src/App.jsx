import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from '../src/components/Navbar';
import Home from './pages/Home';
import Departments from './pages/Departments';
import Admissions from './pages/Admissions';
import Contact from './pages/Contact';
import About from './pages/About';
import Error from './pages/Error';
import AdmissionForm from './pages/AdmissionForm';
import CSEDepartment from './pages/CSEDepartment';


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/departments" element={<Departments />} />
         <Route path="/cseDepartment" element={<CSEDepartment />} />
        <Route path="/admissions/" element={<Admissions />} />
        <Route path="/admissionForm" element={<AdmissionForm />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/About" element={<About />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </Router>
  );
}

export default App;
