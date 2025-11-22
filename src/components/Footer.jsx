import React from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaFileDownload } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Contact Information</h3>
            <div className="footer-contact">
              <a href="mailto:pranav0715@gmail.com" className="footer-item">
                <FaEnvelope />
                <span>pranav0715@gmail.com</span>
              </a>
              <a href="tel:+18574456180" className="footer-item">
                <FaPhone />
                <span>(857) 445-6180</span>
              </a>
              <div className="footer-item">
                <FaMapMarkerAlt />
                <span>Boston, MA</span>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Connect</h3>
            <div className="footer-social">
              <a href="https://linkedin.com/in/pranav0715" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedin />
                <span>LinkedIn</span>
              </a>
              <a href="https://github.com/Pranavprak" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaGithub />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Resume</h3>
            <a href="/resume.pdf" download className="resume-download">
              <FaFileDownload />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Pranav Prakash. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

