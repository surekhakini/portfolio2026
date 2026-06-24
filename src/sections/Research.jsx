import React from 'react'
import { FadeUp } from '../components/AnimatedSection'
import { FiFileText, FiBookOpen } from 'react-icons/fi'
import './Research.css'

const papers = [
  {
    title: 'HealthVerse: A Smart Healthcare Support System for Alzheimer and Elderly Patients',
    abstract: 'Developed HealthVerse, an intelligent healthcare mobile application that leverages real-time GPS tracking, geofencing-based safe zone monitoring, sensor-driven fall detection, medication reminders, and instant caregiver notifications to enhance the safety, independence, and overall well-being of elderly patients with Alzheimer’s disease and age-related cognitive impairments.',
    conference: 'Don Bosco Institute of Technology, Kurla (Computer Engineering Department)',
    year: '2026',
    pdf: "/research.pdf", // Replace with actual PDF URL when available (e.g. "/research/paper-1.pdf")
  },
]


export default function Research() {
  return (
    <section id="research" className="research">
      <div className="container">
        <FadeUp>
          <span className="section-label">Research</span>
          <h2 className="research__heading">Academic Work</h2>
          <p className="research__subheading">
            Research at the intersection of theory and practical systems.
          </p>
        </FadeUp>

        <div className="research__list">
          {papers.map((paper, index) => {
            
            return (
              <FadeUp key={index} delay={index}>
                <div className="research-paper">
                  <div className="research-paper__left">
                    <div className="research-paper__icon">
                      <FiBookOpen size={20} />
                    </div>
                    <div className="research-paper__meta-side">
                      <span className="research-paper__year">{paper.year}</span>
                    </div>
                  </div>

                  <div className="research-paper__content">
                    <div className="research-paper__header">
                      <h3 className="research-paper__title">{paper.title}</h3>
                      <span className="research-paper__venue">Submitted at {paper.conference}</span>
                    </div>

                    <div className="research-paper__abstract-block">
                      <p className="research-paper__abstract-label">Abstract</p>
                      <p className="research-paper__abstract">{paper.abstract}</p>
                    </div>

                    <div className="research-paper__actions">
                      {paper.pdf ? (
                        <a
                          href={paper.pdf}
                          className="research-paper__btn research-paper__btn--primary"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FiFileText size={14} />
                          Read Paper (PDF)
                        </a>
                      ) : (
                        <span className="research-paper__btn research-paper__btn--disabled">
                          <FiFileText size={14} />
                          PDF Available Soon
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
