import React from "react";
import TestimonialCard from "./TestimonialCard";
import "./TestimonialsSection.css";

const testimonials = [
  {
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Lysandra Voss",
    title: "HR Director at TechCorp",
    text: "HRMaster has transformed the way we manage our team.",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Ravi Kumar",
    title: "CEO at Innovate Inc.",
    text: "The payroll automation feature is a game-changer!",
  },
  {
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    name: "Fatima Al-Farsi",
    title: "HR Manager at Global Solutions",
    text: "A must-have tool for any HR department.",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/76.jpg",
    name: "Eliot Tran",
    title: "COO at BrightTech",
    text: "The analytics provided are top-notch.",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    name: "John Doe",
    title: "HR Lead at FutureWorks",
    text: "Seamless integration and easy to use.",
  },
  {
    avatar: "https://randomuser.me/api/portraits/women/22.jpg",
    name: "Priya Singh",
    title: "HRBP at NextGen",
    text: "Support team is very responsive and helpful.",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/12.jpg",
    name: "Carlos Mendez",
    title: "People Ops at Alpha",
    text: "Onboarding new employees is a breeze now.",
  },
  {
    avatar: "https://randomuser.me/api/portraits/women/33.jpg",
    name: "Anna Lee",
    title: "HR Specialist at BetaCorp",
    text: "The dashboard is intuitive and saves us a lot of time.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section">
      
      <hr className="testimonials-divider" />
      <h2 className="testimonials-title">What Our Customers Say</h2>
      <div className="testimonials-scroll-row-wrapper">
        <div className="testimonials-scroll-row">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
      
      <div className="testimonials-vertical-bar" />
      <div className="testimonials-fade-right" />
      
      <hr className="testimonials-divider testimonials-divider-bottom" />
    </section>
  );
}