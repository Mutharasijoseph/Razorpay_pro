import React from "react";
import "./thank.css";

const ThankYou = () => {
  return (
    <div className="thank-container">
      <div className="thank-box">
      <img 
  src="./logo.png" 
  alt="Logo" 
  className="thank-logo" 
  style={{ width: "120px", height: "auto", display: "block", margin: "0 auto" }} 
/>


        <h2>THANK YOU!</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="contact-info">
          <p>📧 Email: contact@example.com</p>
          <p>📞 Phone: +123 456 7890</p>
        </div>
        <div className="links">
          <a href="https://example.com" target="_blank" rel="noopener noreferrer">
            Visit Our Website
          </a>
          <a href="https://example.com/support" target="_blank" rel="noopener noreferrer">
            Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
