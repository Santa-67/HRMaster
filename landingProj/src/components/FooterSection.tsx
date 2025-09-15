import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import "./FooterSection.css";

export default function FooterSection() {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo">
            
            <span className="footer-logo-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <g>
                  <circle cx="12" cy="12" r="2" fill="#e0e0e0"/>
                  <line x1="12" y1="3" x2="12" y2="21" stroke="#e0e0e0" strokeWidth="2"/>
                  <line x1="3" y1="12" x2="21" y2="12" stroke="#e0e0e0" strokeWidth="2"/>
                  <line x1="5.5" y1="5.5" x2="18.5" y2="18.5" stroke="#e0e0e0" strokeWidth="2"/>
                  <line x1="18.5" y1="5.5" x2="5.5" y2="18.5" stroke="#e0e0e0" strokeWidth="2"/>
                </g>
              </svg>
            </span>
            <span className="footer-logo-text">HRMaster</span>
          </div>
          <div className="footer-socials">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <div className="footer-link-title">Company</div>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
            <a href="#">Blog</a>
          </div>
          <div>
            <div className="footer-link-title">Product</div>
            <a href="#">Features</a>
            <a href="#">Pricing</a>
            <a href="#">Integrations</a>
            <a href="#">Demo</a>
          </div>
          <div>
            <div className="footer-link-title">Resources</div>
            <a href="#">Help Center</a>
            <a href="#">Community</a>
            <a href="#">Developers</a>
            <a href="#">API Documentation</a>
          </div>
          <div>
            <div className="footer-link-title">Legal</div>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}