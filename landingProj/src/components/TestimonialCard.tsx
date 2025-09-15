import React from "react";

interface TestimonialCardProps {
  avatar: string;
  name: string;
  title: string;
  text: string;
}

export default function TestimonialCard({ avatar, name, title, text }: TestimonialCardProps) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-header">
        <img src={avatar} alt={name} className="testimonial-avatar" />
        <div>
          <div className="testimonial-name">{name}</div>
          <div className="testimonial-title">{title}</div>
        </div>
      </div>
      <div className="testimonial-content-row">
        <div className="testimonial-divider" />
        <div className="testimonial-text">{text}</div>
      </div>
    </div>
  );
}