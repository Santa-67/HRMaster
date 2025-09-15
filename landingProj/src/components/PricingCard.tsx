import React from "react";

interface PricingCardProps {
  title: string;
  price?: string;
  subtitle: string;
  buttonText: string;
  features: string[];
  highlighted?: boolean;
}

export default function PricingCard({
  title,
  price,
  subtitle,
  buttonText,
  features,
  highlighted = false,
}: PricingCardProps) {
  return (
    <div className={`pricing-card${highlighted ? " highlighted" : ""}`}>
      <div className="pricing-card-header">
        <span className="pricing-card-title">{title}</span>
      </div>
      <div className="pricing-card-price-row">
        {price ? (
          <>
            <span className="pricing-card-price">{price}</span>
            <span className="pricing-card-per">per month</span>
          </>
        ) : (
          <span className="pricing-card-contact">Contact Us</span>
        )}
      </div>
      <div className="pricing-card-subtitle">{subtitle}</div>
      <button className={`pricing-card-btn${highlighted ? " highlighted" : ""}`}>
        {buttonText}
      </button>
      <div className="pricing-card-divider" />
      <ul className="pricing-card-features">
        {features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </div>
  );
}