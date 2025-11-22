import React from 'react'
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaMapMarkerAlt } from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <p className="contact-intro">
            I'm always open to discussing new opportunities, interesting projects, or just having a chat.
            Feel free to reach out!
          </p>
          <div className="contact-info">
            <a href="mailto:pranav0715@gmail.com" className="contact-item">
              <FaEnvelope />
              <span>pranav0715@gmail.com</span>
            </a>
            <a href="tel:+18574456180" className="contact-item">
              <FaPhone />
              <span>(857) 445-6180</span>
            </a>
            <div className="contact-item">
              <FaMapMarkerAlt />
              <span>Boston, MA</span>
            </div>
            <a href="https://linkedin.com/in/pranav0715" target="_blank" rel="noopener noreferrer" className="contact-item">
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com/Pranavprak" target="_blank" rel="noopener noreferrer" className="contact-item">
              <FaGithub />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

