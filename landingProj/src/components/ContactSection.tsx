import React from "react";
import "./ContactSection.css";

export default function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-bg-title">contact us</div>
      <div className="contact-content">
        <div className="contact-left">
          <h2>
            <span className="contact-highlight">Have a Query!</span>
            <br />
            <span className="contact-highlight">Let’s discuss</span>
          </h2>
          <div className="contact-thankyou">
            Thank you for getting in touch!<br />
            Kindly.<br />
            Fill the form, have a great day!
          </div>
        </div>
        <form className="contact-form">
          <div className="contact-form-row">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
          </div>
          <div className="contact-form-row">
            <input type="text" placeholder="Phone Number" />
            <select>
              <option>Country</option>
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
              
            </select>
          </div>
          <div className="contact-form-row">
            <input type="text" placeholder="Describe Query" />
            <select>
              <option>Query Related</option>
              <option>Support</option>
              <option>Sales</option>
              <option>General</option>
            </select>
          </div>
          <div className="contact-form-row">
            <textarea placeholder="Message" rows={2} />
          </div>
          <button type="submit" className="contact-submit-btn">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}