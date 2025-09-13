import React, { useEffect, useRef } from "react";
import "./Projects.css";
import Cover from "./Cover";

const projects = [
  { year: "2022", title: "Cancer Detection AI", desc: "AI-powered image classifier to detect cancer cells.", img: "/igem.jpg", side: "left" },
  { year: "2023", title: "Green Energy Dashboard", desc: "Dashboard to track renewable energy usage.", img: "/igem.jpg", side: "right" },
  { year: "2023", title: "Healthcare Blockchain", desc: "Decentralized system for patient data security.", img: "/igem.jpg", side: "left" },
  { year: "2022", title: "Smart Agriculture", desc: "IoT solution to monitor crops efficiently.", img: "/igem.jpg", side: "right" },
  { year: "2024", title: "Synthetic Biology Simulator", desc: "Simulation tool for gene circuits.", img: "/igem.jpg", side: "left" },
  { year: "2023", title: "Mars Rover Vision AI", desc: "Deep learning model for surface image classification.", img: "/igem.jpg", side: "right" },
  { year: "2024", title: "Drug Discovery ML", desc: "ML pipeline for protein-ligand docking.", img: "/igem.jpg", side: "left" },
  { year: "2024", title: "Carbon Footprint Tracker", desc: "Platform to estimate & reduce emissions.", img: "/igem.jpg", side: "right" }
];

export default function Projects() {
  const itemsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.2 } // trigger when 20% visible
    );

    itemsRef.current.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Banner */}
      <Cover text="Our Projects" />

      {/* Timeline Section */}
      <section className="projects-timeline-section">
        <div className="timeline-header">
          <h1>Our Previous Projects</h1>
          <p>
            Over the years, our team has worked on groundbreaking projects across
            healthcare, sustainability, and technology. Here are some highlights:
          </p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          {projects.map((p, index) => (
            <div
              key={index}
              className={`timeline-item ${p.side === "left" ? "left" : "right"}`}
            >
              <div className="timeline-icon">📌</div>
              <div
                ref={el => (itemsRef.current[index] = el)}
                className="timeline-content"
              >
                <img src={p.img} alt={p.title} />
                <span className="timeline-year">{p.year}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <a href="#" className="know-more-btn">
                  Know More
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
