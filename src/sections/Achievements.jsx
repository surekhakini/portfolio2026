import React from 'react'
import { FadeUp } from '../components/AnimatedSection'
import './Achievements.css'

// Optional: add `image` with path under `public/achievements/` (e.g. '/achievements/cert-1.jpg')
const items = [
  { date: 'Sept 2025', title: 'Smart India Hackathon(SIH)', description: 'Nominated for internal hackathon.', image: '/SIH.jpeg' },
  { date: 'Nov 2025', title: 'Deloitte', description: 'Completed Deloitte Australia Technology Job Simulation, gaining experience in real-world tech problem-solving.', image: '/Deloitte.jpeg' },
  { date: 'Dec 2025', title: 'Goldman Sachs', description: 'Completed Goldman Sachs Risk Job Simulation, gaining experience in risk analysis and financial decision-making.', image: '/GoldmanSachs.jpeg' },
  { date: 'Dec 2025', title: 'JPMorgan Chase', description: 'Completed JPMorgan Chase Software Engineering Job Simulation, gaining experience in real-world software development and problem-solving.', image: '/JPMorganChase.jpeg' },
  { date: 'Dec 2025', title: 'AWS APAC Solutions', description: 'Completed AWS APAC Solutions Architecture Virtual Experience, gaining experience in cloud architecture and scalable system design.', image: '/AWSAPACSolutions.jpeg' },
  { date: 'April 2026', title: 'ColoHacks', description: 'Won the AIML Domain Prize at ColoHacks by creating an AI-driven recommendation engine.', image: '/ColoHacks.jpeg' },
]

export default function Achievements() {
  return (
    <section id="achievements" className="achievements">
      <div className="container">
        <FadeUp>
          <span className="section-label">Achievements</span>
          <h2 className="achievements__heading">Recognition & Milestones</h2>
        </FadeUp>

        <div className="achievements__grid">
          {items.map((item, i) => (
            <FadeUp key={i} delay={i * 0.08}>
              <div className="achieve-card">
              <div className="achieve-item">
                  {item.image && (
                    (() => {
                      const imgSrc = typeof item.image === 'string' ? (item.image.startsWith('/') ? item.image : `/${item.image}`) : ''
                      return (
                        <a href={imgSrc} target="_blank" rel="noopener noreferrer">
                          <img src={imgSrc} alt={`${item.title} certificate`} className="achieve-item__img" />
                        </a>
                      )
                    })()
                  )}
                  <div className="achieve-item__content">
                    <p className="achieve-item__title">{item.title}</p>
                    <p className="achieve-item__desc">{item.description}</p>
                  </div>
                  <span className="achieve-item__date">{item.date}</span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
