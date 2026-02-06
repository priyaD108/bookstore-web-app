import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about">
      <h1>About Us</h1>
      <div className="about-image">
        <img src="/images/9.jpg" alt="Bookstore Interior" />
      </div>
      <p>PriyaDiwakar Bookstore is created for a React project. We aim to provide a wide selection of books to our customers and promote the joy of reading.</p>
      <div className="student-details">
        <h2>Student Details</h2>
        <ul>
          <li><strong>Name:</strong> Priya Diwakar</li>
          <li><strong>Reg No:</strong> 23BCE0901</li>
          <li><strong>Course Code:</strong> BCSE203E</li>
          <li><strong>Course Title:</strong> Web Programming</li>
          <li><strong>Slot:</strong> L37 + L38 + L53+ L54</li>
        </ul>
      </div>
      <div className="store-info">
        <h2>Store Information</h2>
        <p><strong>Address:</strong> 123 Book Street, Literary City, 12345</p>
        <p><strong>Phone:</strong> (555) 123-4567</p>
        <p><strong>Email:</strong> info@priyadiwakar23bce0901bookstore.com</p>
      </div>
    </div>
  );
}

export default About;