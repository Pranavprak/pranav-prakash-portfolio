import React from 'react'
import './SocialProof.css'

const SocialProof = () => {
  const companies = [
    { name: "Sunny Benefits", logo: "🏥" },
    { name: "IBM", logo: "💼" },
    { name: "UPS", logo: "📦" },
    { name: "Northeastern University", logo: "🎓" }
  ]

  const achievements = [
    { metric: "40%", description: "Reduced environment provisioning time" },
    { metric: "30%", description: "Increased deployment frequency" },
    { metric: "500+", description: "Users supported on cloud platform" },
    { metric: "200+", description: "Students mentored as Teaching Assistant" }
  ]

  return (
    <section id="social-proof" className="social-proof">
      <div className="container">
        <h2 className="section-title">Experience & Achievements</h2>
        
        <div className="companies-section">
          <h3 className="subsection-title">Companies & Clients</h3>
          <div className="companies-grid">
            {companies.map((company, index) => (
              <div key={index} className="company-logo">
                <div className="logo-icon">{company.logo}</div>
                <span className="company-name">{company.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="achievements-section">
          <h3 className="subsection-title">Quantifiable Achievements</h3>
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <div key={index} className="achievement-card">
                <div className="achievement-metric">{achievement.metric}</div>
                <div className="achievement-description">{achievement.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SocialProof

