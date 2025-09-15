import React from "react";
import "./Integrations.css";

export default function HowItWorksAndIntegrations() {
  return (
    <section className="howitworks-integrations-section">
      <div className="howitworks-block">
        <h2 className="howitworks-title">How It Works</h2>
        <ol className="howitworks-list">
          <li>Sign up and set up your company profile.</li>
          <li>Add employees and configure payroll settings.</li>
          <li>Track attendance and generate reports.</li>
          <li>Automate payroll and manage HR tasks.</li>
        </ol>
      </div>
      <div className="integrations-block">
        <h2 className="integrations-title">Integrations</h2>
        <div className="integrations-grid">
          
          <span className="integration-item" style={{ gridColumn: 1 }}>Slack</span>
          <span className="integration-item" style={{ gridColumn: 3 }}>Teams</span>
          <span className="integration-item" style={{ gridColumn: 5 }}>Zoom</span>
          <span className="integration-item" style={{ gridColumn: 7 }}>gmail</span>
          <span className="integration-item" style={{ gridColumn: 9 }}>outlook</span>
          
          <span className="integration-item" style={{ gridColumn: 2, gridRow: 2 }}>Asana</span>
          <span className="integration-item" style={{ gridColumn: 4, gridRow: 2 }}>Dropbox</span>
          <span className="integration-item" style={{ gridColumn: 6, gridRow: 2 }}>AWS</span>
          <span className="integration-item" style={{ gridColumn: 8, gridRow: 2 }}>Salesforce</span>
        </div>
      </div>
    </section>
  );
}