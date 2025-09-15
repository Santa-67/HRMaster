import React from "react";
import "./Navbar.css";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="navbar-logo">
          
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
        <span style={{ marginLeft: "0px" }}>HRMaster</span>
      </div>
      <div className="navbar-center">
        {["Features", "Pricing", "Integrations", "Contact"].map((item) => (
          <div className="navbar-item" key={item}>
            {item}
            <span className="dropdown-arrow">&#9662;</span>
          </div>
        ))}
      </div>
      <div className="navbar-right">
        <button className="login-btn">Log In</button>
        <button className="free-btn">Try it Free</button>
      </div>
    </nav>
  );
};

export default Navbar;