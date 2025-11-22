import React from 'react'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      title: "Full Stack Engineer (Co-op)",
      company: "Sunny Benefits",
      location: "Boston, USA",
      period: "Jan 2025 – Present",
      responsibilities: [
        "Led front-end development using React Native and React, delivering Level Access-compliant accessibility across mobile and web platforms",
        "Built backend microservices using Spring Boot and automated infrastructure with Terraform, reducing environment provisioning time by 40%",
        "Designed and deployed AWS Lambda functions for event-driven data processing, improving system scalability and reducing processing latency",
        "Integrated Auth0 for authentication and authorization, extending the platform to support multiple client-specific SSO configurations using OAuth 2.0, OpenID Connect, and machine-to-machine tokens",
        "Architected secure AWS networking using VPCs, subnets, and security groups, and implemented global content delivery by deploying CloudFront distributions",
        "Implemented CI/CD pipelines using GitHub Actions, increasing deployment frequency and reducing manual errors by 30%",
        "Integrated Validic Mobile SDK with Apple HealthKit, enabling real-time ingestion of user wellness data"
      ]
    },
    {
      title: "Graduate Teaching Assistant",
      company: "Northeastern University",
      location: "Boston, USA",
      period: "Sept 2024 – Dec 2024",
      responsibilities: [
        "Assisted in teaching full stack development (HTML/CSS, JavaScript, React, Node.js, Express, MongoDB) to 200+ students",
        "Evaluated 100+ assignments weekly, providing actionable feedback and mentoring students on debugging, best practices, and code optimization"
      ]
    },
    {
      title: "Software Developer",
      company: "IBM (Client - UPS)",
      location: "Chennai, India",
      period: "Jan 2021 – Jul 2023",
      responsibilities: [
        "Led development of RESTful APIs using Spring Boot and Node.js (Express), increasing data processing speed by 40%",
        "Built interactive front-end interfaces using ReactJS and Angular, enhancing load times and user experience across enterprise tools",
        "Introduced Redis caching within Spring Boot services to reduce repeated computations and database accesses",
        "Monitored and debugged distributed applications using GCP dashboards, achieving an average issue resolution time of 2 hours",
        "Streamlined CI/CD pipelines using OpenShift and Jenkins, reducing deployment time by 20%",
        "Enhanced system security through vulnerability scanning and remediation using Netsparker and SonarQube, reducing incident response time by 25%"
      ]
    }
  ]

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Work Experience</h2>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-item">
              <div className="experience-header">
                <h3 className="experience-title">{exp.title}</h3>
                <div className="experience-meta">
                  <span className="experience-company">{exp.company}</span>
                  <span className="experience-location">{exp.location}</span>
                </div>
                <span className="experience-period">{exp.period}</span>
              </div>
              <ul className="experience-responsibilities">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx}>{resp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

