import React from 'react'
import './Education.css'

const Education = () => {
  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-item">
          <div className="education-header">
            <h3 className="education-degree">Master of Science in Software Engineering Systems</h3>
            <span className="education-school">Northeastern University</span>
            <span className="education-location">Boston, MA</span>
          </div>
          <div className="education-details">
            <span className="education-period">Expected Dec 2025</span>
            <span className="education-gpa">CGPA: 3.84</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education

