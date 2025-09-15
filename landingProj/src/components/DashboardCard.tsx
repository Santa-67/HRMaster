import React from "react";
import img1 from "../assets/img_1.jpg";
import img2 from "../assets/img_2.jpg";
import img3 from "../assets/bg_img.png";
import "./DashboardCard.css";

const DashboardCard: React.FC = () => {
  return (
    <div className="dashboard-card">
      <div className="dashboard-header">
        <span className="dashboard-logo">
          
        </span>
        <span className="dashboard-title">HRMaster</span>
        <button className="dashboard-btn">Book a Demo</button>
      </div>
      <div className="dashboard-content">
        <div className="dashboard-main">
          <div className="dashboard-box">
            <img
              src={img1}
              alt="Slot 1"
              className="dashboard-img"
              style={{ objectPosition: "0% 40%" }}
            />
          </div>
          <div className="dashboard-box">
            <img
              src={img2}
              alt="Slot 2"
              className="dashboard-img"
              style={{ objectPosition: "0% 40%" }}
            />
          </div>
        </div>
        <div className="dashboard-side">
          <div className="dashboard-side-box">
            <img
              src={img3}
              alt="Slot 3"
              className="dashboard-img"
              style={{ objectPosition: "right top" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;