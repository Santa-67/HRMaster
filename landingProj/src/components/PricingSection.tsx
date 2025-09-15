import React from "react";
import PricingCard from "./PricingCard";
import "./PricingSection.css";

export default function PricingSection() {
  return (
    <section className="pricing-section">
      <h2 className="pricing-title">Pricing</h2>
      <div className="pricing-subtitle">
        Choose the plan that's right for your business.
      </div>
      <div className="pricing-cards-row">
        <PricingCard
          title="Basic"
          price="$29"
          subtitle="Small Teams"
          buttonText="Select Plan"
          features={[
            "Employee Management",
            "Payroll Automation",
            "Attendance Tracking",
            "Basic Analytics",
            "Email Support",
          ]}
        />
        <PricingCard
          title="Professional"
          price="$59"
          subtitle="Growing Businesses"
          buttonText="Start with Plus"
          features={[
            "All Basic Features",
            "Advanced Analytics",
            "Priority Support",
            "Custom Reports",
            "Integrations",
          ]}
          highlighted
        />
        <PricingCard
          title="Enterprise"
          subtitle="Large Enterprises"
          buttonText="Contact Sales"
          features={[
            "All Professional Features",
            "Dedicated Account Manager",
            "Custom Integrations",
            "Onboarding Assistance",
            "24/7 Support",
          ]}
        />
      </div>
      <hr className="pricing-divider-bottom" />
    </section>
  );
}