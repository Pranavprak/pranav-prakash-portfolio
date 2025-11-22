import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Hi, I'm <span className="highlight">Pranav Prakash</span>
        </h1>
        <h2 className="hero-subtitle">Full Stack Engineer specializing in Cloud-Native Applications</h2>
        <p className="hero-description">
          I transform complex technical challenges into scalable, accessible solutions. 
          With expertise in React, React Native, Spring Boot, and AWS, I deliver measurable impact 
          through clean architecture, automated infrastructure, and user-centric design. 
          Currently building enterprise-grade applications at Sunny Benefits while pursuing 
          my Master's in Software Engineering Systems at Northeastern University.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-secondary">Get In Touch</a>
        </div>
        <div className="hero-social">
          <a href="https://github.com/Pranavprak" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/pranav0715" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="mailto:pranav0715@gmail.com" aria-label="Email">
            <FaEnvelope />
          </a>
          <a href="tel:+18574456180" aria-label="Phone">
            <FaPhone />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero

