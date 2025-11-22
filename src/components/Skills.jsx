import React from 'react'
import './Skills.css'

const Skills = () => {
  const coreCompetencies = [
    { name: "Full Stack Development", proficiency: 95 },
    { name: "Cloud Architecture", proficiency: 90 },
    { name: "DevOps & CI/CD", proficiency: 85 },
    { name: "Mobile Development", proficiency: 80 }
  ]

  const toolsTechnologies = [
    { name: "React/React Native", proficiency: 95 },
    { name: "Spring Boot", proficiency: 90 },
    { name: "AWS Services", proficiency: 88 },
    { name: "Node.js/Express", proficiency: 92 },
    { name: "Terraform", proficiency: 85 },
    { name: "Docker", proficiency: 87 },
    { name: "MongoDB/PostgreSQL", proficiency: 90 },
    { name: "Git/GitHub Actions", proficiency: 93 }
  ]

  const industryExperience = [
    "Healthcare & Benefits",
    "Logistics & Supply Chain",
    "E-commerce & Marketplace",
    "Cloud Infrastructure"
  ]

  const skillCategories = [
    {
      title: "Languages",
      skills: ["Java", "TypeScript", "JavaScript", "SQL", "Python"]
    },
    {
      title: "Frameworks",
      skills: ["React Native", "React", "Spring Boot", "Node.js", "Express", "Angular"]
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS (Lambda, DynamoDB, Redshift, VPC)", "GCP", "Terraform", "Docker", "Jenkins", "GitHub Actions"]
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB"]
    },
    {
      title: "Tools",
      skills: ["Git", "Postman", "SonarQube", "VS Code", "IntelliJ", "Xcode", "Android Studio"]
    },
    {
      title: "Certifications",
      skills: ["Azure Fundamentals", "Full Stack Developer (IIHT)"]
    }
  ]

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        
        <div className="core-competencies">
          <h3 className="subsection-title">Core Competencies</h3>
          <div className="proficiency-list">
            {coreCompetencies.map((skill, index) => (
              <div key={index} className="proficiency-item">
                <div className="proficiency-header">
                  <span className="proficiency-name">{skill.name}</span>
                  <span className="proficiency-percent">{skill.proficiency}%</span>
                </div>
                <div className="proficiency-bar">
                  <div 
                    className="proficiency-fill" 
                    style={{ width: `${skill.proficiency}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tools-technologies">
          <h3 className="subsection-title">Tools & Technologies</h3>
          <div className="proficiency-list">
            {toolsTechnologies.map((tool, index) => (
              <div key={index} className="proficiency-item">
                <div className="proficiency-header">
                  <span className="proficiency-name">{tool.name}</span>
                  <span className="proficiency-percent">{tool.proficiency}%</span>
                </div>
                <div className="proficiency-bar">
                  <div 
                    className="proficiency-fill" 
                    style={{ width: `${tool.proficiency}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="industry-experience">
          <h3 className="subsection-title">Industry Experience</h3>
          <div className="industry-tags">
            {industryExperience.map((industry, index) => (
              <span key={index} className="industry-tag">{industry}</span>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="skill-category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

