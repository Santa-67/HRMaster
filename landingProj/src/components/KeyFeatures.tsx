import React from "react";
import "./KeyFeatures.css";
import img1 from "../assets/feature1.jpg";
import img2 from "../assets/feature2.jpg";
import img3 from "../assets/feature3.jpg";
import img4 from "../assets/feature4.jpg";

const features = [
	{
		title: "Employee Management",
		desc: "Streamline employee records and data.",
		img: img1,
		tag1: "Data Insights",
		tag2: "Employee Profiles",
	},
	{
		title: "Payroll Automation",
		desc: "Automate payroll processes with ease.",
		
		heading: "Automated Payments",
	},
	{
		title: "Attendance Tracking",
		desc: "Monitor and manage attendance effortlessly.",
		img: img3,
		tag1: "Time Logs",
	},
	{
		title: "Analytics",
		desc: "Gain insights with powerful analytics.",
		img: img4,
		tag1: "Custom Reports",
		tag2: "Performance",
	},
];

const DashedCircleSVG = () => (
	<span className="tag-circle-icon">
		<svg width="28" height="28" viewBox="0 0 28 28">
			<circle
				cx="14"
				cy="14"
				r="12"
				fill="none"
				stroke="#a99cf7"
				strokeWidth="3"
				strokeDasharray="6,4"
			/>
		</svg>
	</span>
);

const KeyFeatures: React.FC = () => (
	<div className="key-features-section">
		<h2 className="key-features-title">Key Features</h2>
		<div className="key-features-grid">
			{features.map((f, i) => (
				<div className="feature-card" key={f.title}>
					
					<div className="feature-info">
						<div className="feature-title">{f.title}</div>
						<div className="feature-desc">{f.desc}</div>
					</div>
					
					{i === 2 ? (
						<div className="attendance-card-bg">
							<div className="attendance-card">
								<div className="attendance-header">
									<img src={f.img} alt="profile" className="attendance-profile" />
									<span className="attendance-heading">Time Logs</span>
								</div>
								<div className="attendance-bar-main"></div>
								<div className="attendance-bar1"></div>
								<div className="attendance-bar2"></div>
							</div>
								
							
							<div className="attendance-vertical-box"></div> 
						</div>
					) : (
						<div className="feature-img-wrap">
							{(i === 0 || i === 3) && <div className="feature-bar-top"></div>}
							
							{i === 1 && f.heading && (
								<>
									<div className="feature-img-heading">{f.heading}</div>
									<div className="blank-spaces-vertical">
										<div className="blank-space"></div>
										<div className="blank-space"></div>
									</div>
									<button className="feature-action-btn">Tax Management</button>
								</>
							)}
							
							{i !== 1 && (
								<>
									{i === 0 ? (
										<div className="feature-img-inner-wrap">
											<img src={f.img} alt={f.title} className="feature-img" />
										</div>
									) : (
										<img src={f.img} alt={f.title} className="feature-img" />
									)}
									{f.tag1 && (
										<div className="feature-tag-top-right">
											{(i === 0 || i === 3) && <DashedCircleSVG />}
											{f.tag1}
										</div>
									)}
									{f.tag2 && (
										<div className="feature-tag-bottom-left">
											{(i === 0 || i === 3) && <DashedCircleSVG />}
											{f.tag2}
										</div>
									)}
								</>
							)}
						</div>
					)}
				</div>
			))}
		</div>
		
		<hr className="key-features-divider" />
	</div>
);

export default KeyFeatures;