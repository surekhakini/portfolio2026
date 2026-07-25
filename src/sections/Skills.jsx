import React from 'react'
import { FadeUp } from '../components/AnimatedSection'
import './Skills.css'

const skillCategories = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'Java' },
      { name: 'Python' },
      { name: 'C++' },
      { name: 'JavaScript' },
      { name: 'C Programming' },
    ],
  },
  {
    category: 'Web Development',
    skills: [
      { name: 'React.js' },
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'REST APIs' },
      { name: 'MongoDB' },
    ],
  },
  {
    category: 'Data Structures & Algorithms',
    skills: [
      { name: 'Arrays & Strings' },
      { name: 'Trees & Graphs' },
      { name: 'Dynamic Programming' },
      { name: 'Sorting & Searching' },
      { name: 'Greedy Algorithms' },
    ],
  },
  {
    category: 'Tools & Platforms',
    skills: [
      { name: 'Git & GitHub' },
      { name: 'Docker' },
      { name: 'Figma' },
      { name: 'VS Code' },
      { name: 'Electron' },
    ],
  },
]

function SkillItem({ name }) {
  return (
    <div className="skill-item">
      <div className="skill-item__header">
        <span className="skill-item__name">{name}</span>
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <FadeUp>
          <span className="section-label">Skills</span>
          <h2 className="skills__heading">Technical Expertise</h2>
          <p className="skills__subheading">
            A snapshot of the tools and technologies I work with regularly.
          </p>
        </FadeUp>

        <div className="skills__grid">
          {skillCategories.map((cat, ci) => (
            <FadeUp key={ci} delay={ci * 0.5}>
              <div className="skill-card">
                <h3 className="skill-card__title">{cat.category}</h3>
                <div className="skill-card__list">
                  {cat.skills.map((skill, si) => (
                    <SkillItem
                      key={si}
                      name={skill.name}
                    />
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
