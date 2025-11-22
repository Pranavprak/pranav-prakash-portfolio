import React from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: "locALL - Community Platform",
      role: "Full Stack Developer",
      timeline: "3 months",
      teamSize: "4 members",
      impactMetric: "Increased user engagement by 45%",
      thumbnail: "🚀",
      problemStatement: "Local communities lacked a unified platform to discover events, connect with neighbors, and access local services, leading to fragmented experiences and missed opportunities.",
      technologies: ["React", "NodeJS", "Express", "MongoDB", "MaterialUI", "Mapbox", "Stripe", "OpenWeatherMap"],
      description: [
        "Developed a community-focused platform featuring event discovery, geolocation-based experience, and an interactive marketplace",
        "Integrated Mapbox, Stripe Payments, and OpenWeatherMap APIs for maps, payment handling, and real-time weather insights",
        "Implemented real-time notifications and geolocation services, resulting in 45% increase in user engagement"
      ],
      github: "https://github.com/Pranavprak/locALL",
      caseStudy: "#"
    },
    {
      title: "Cloud Web Application",
      role: "Backend & DevOps Engineer",
      timeline: "4 months",
      teamSize: "3 members",
      impactMetric: "Reduced deployment time by 40%",
      thumbnail: "☁️",
      problemStatement: "Manual infrastructure provisioning and deployment processes were time-consuming and error-prone, requiring a scalable cloud-native solution with automated CI/CD pipelines.",
      technologies: ["Spring Boot", "MySQL", "Terraform", "Packer", "GCP", "GitHub Actions", "Cloud Functions", "Pub/Sub"],
      description: [
        "Built cloud-native backend services using Spring Boot, Hibernate, and Terraform for automated provisioning of VMs, VPCs, and Cloud SQL",
        "Designed CI/CD pipelines for testing, image builds, and infrastructure deployment using GitHub Actions, reducing deployment time by 40%",
        "Implemented serverless workflows with Cloud Functions and Pub/Sub for real-time notifications and database updates, supporting 500+ users"
      ],
      github: "https://github.com/Pranavprak/cloud-app",
      caseStudy: "#"
    },
    {
      title: "Vehicle Insurance Web Application",
      role: "Full Stack Developer",
      timeline: "3 months",
      teamSize: "Solo Project",
      impactMetric: "Streamlined insurance management process",
      thumbnail: "🚗",
      problemStatement: "Traditional vehicle insurance management systems lacked user-friendly interfaces and efficient data management, requiring a modern web application with robust RESTful APIs for seamless insurance operations.",
      technologies: ["Angular", "TypeScript", "Spring Boot", "MySQL", "HTML", "CSS", "Bootstrap"],
      description: [
        "Conceptualized and developed a robust Vehicle Insurance Web Application, ensuring optimal user experience and responsiveness throughout the project's lifecycle",
        "Led both front-end and back-end development, employing Spring Boot to create RESTful APIs for efficient data management, resulting in a streamlined and user-friendly application"
      ],
      github: "https://github.com/Pranavprak/Vehicle-Insurance",
      caseStudy: "#"
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-thumbnail">
                <div className="thumbnail-icon">{project.thumbnail}</div>
              </div>
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link" aria-label="GitHub">
                      <FaGithub />
                    </a>
                  )}
                  <a href={project.caseStudy} className="project-link" aria-label="Case Study">
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
              <div className="project-meta">
                <div className="meta-item">
                  <span className="meta-label">Role:</span>
                  <span className="meta-value">{project.role}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Timeline:</span>
                  <span className="meta-value">{project.timeline}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Team:</span>
                  <span className="meta-value">{project.teamSize}</span>
                </div>
              </div>
              <div className="project-impact">
                <span className="impact-badge">📈 {project.impactMetric}</span>
              </div>
              <div className="project-problem">
                <h4 className="problem-title">Problem Statement</h4>
                <p className="problem-text">{project.problemStatement}</p>
              </div>
              <div className="project-technologies">
                <span className="tech-label">Tech Stack:</span>
                <div className="tech-tags">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
              <ul className="project-description">
                {project.description.map((desc, idx) => (
                  <li key={idx}>{desc}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

