import React from 'react'
import { FaArrowRight } from 'react-icons/fa'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate Full Stack Engineer with a strong foundation in software development
              and cloud technologies. Currently working as a Full Stack Engineer at Sunny Benefits
              and pursuing my Master's degree in Software Engineering Systems at Northeastern University.
            </p>
            <p>
              With experience building scalable applications using React, React Native, Spring Boot,
              and AWS cloud services, I specialize in creating accessible, performant, and secure
              solutions. I'm passionate about clean code, best practices, and continuous learning.
            </p>
            <p>
              When I'm not coding, I enjoy contributing to open-source projects, exploring new
              technologies, and sharing knowledge with the developer community.
            </p>
          </div>
          <div className="about-cta">
            <a href="#about-full" className="about-link">
              Read Full Story <FaArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

