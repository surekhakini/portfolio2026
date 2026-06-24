import React from 'react'
import { motion } from 'framer-motion'
import { FadeUp } from '../components/AnimatedSection'
import { FiCalendar, FiAward, FiBook } from 'react-icons/fi'
import './Education.css'

const educationData = [
  {
    institution: 'Don Bosco Institute of Technology, Kurla',
    degree: 'Bachelor of Computer Engineering',
    cgpa: '8.503 / 10.0',
    year: '[2024] — Present',
    status: 'Ongoing',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Software Engineering',
      'Web Development'
    ],
  },
  {
    institution: 'Royal Junior College, Dombivli',
    degree: 'Higher Secondary Education (Class XII)',
    cgpa: '65.67%',
    year: '[2023] — [2024]',
    status: 'Completed',
    coursework: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
  },
  {
    institution: 'The South Indian Association High School, Dombivli',
    degree: 'Secondary Education (Class X)',
    cgpa: '94%',
    year: '[2021] — [2022]',
    status: 'Completed',
    coursework: ['Mathematics', 'Science', 'Social Studies', 'English'],
  },
]

export default function Education() {
  return (
    <section id="education" className="education">
      <div className="container">
        <FadeUp>
          <span className="section-label">Education</span>
          <h2 className="education__heading">Academic Journey</h2>
        </FadeUp>

        <div className="education__timeline">
          {educationData.map((item, index) => (
            <FadeUp key={index} delay={index}>
              <div className="edu-item">
                {/* Timeline marker */}
                <div className="edu-item__marker">
                  <div className="edu-item__dot" />
                  {index < educationData.length - 1 && (
                    <div className="edu-item__line" />
                  )}
                </div>

                {/* Card */}
                <div className="edu-item__card">
                  <div className="edu-item__header">
                    <div className="edu-item__meta">
                      <span className={`edu-item__status ${item.status === 'Ongoing' ? 'edu-item__status--active' : ''}`}>
                        {item.status === 'Ongoing' && <span className="edu-item__status-dot" />}
                        {item.status}
                      </span>
                      <span className="edu-item__year">
                        <FiCalendar size={12} />
                        {item.year}
                      </span>
                    </div>
                    <div className="edu-item__cgpa">
                      <FiAward size={14} />
                      {item.cgpa}
                    </div>
                  </div>

                  <h3 className="edu-item__institution">{item.institution}</h3>
                  <p className="edu-item__degree">{item.degree}</p>

                  <div className="edu-item__body">
                    <div className="edu-item__coursework">
                      <p className="edu-item__section-label">
                        <FiBook size={12} />
                        Relevant Coursework
                      </p>
                      <div className="edu-item__tags">
                        {item.coursework.map((course, i) => (
                          <span key={i} className="edu-item__tag">{course}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
