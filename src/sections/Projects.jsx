import React from 'react'
import { FadeUp } from '../components/AnimatedSection'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'Rizzz Chat',
    tagline: 'Designed and developed a real-time group chat application using the MERN stack and Socket.IO, facilitating seamless communication for 15–20 concurrent users on a shared network.',
    description: 'A brief high-level explanation of the project.',
    problem: '[What problem does this solve?]',
    solution: '[How did you solve it?]',
    learnings: '[Key learnings from this project.]',
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Socket.IO",
      "JavaScript",
      "Git",
      "GitHub"
    ],
    demo: "https://rizzchat1007.web.app/",
    status: 'Completed',
    layout: 'content-left',
    screenshot: '/proj6.jpeg',
  },
  

  {
    id: 2,
    title: 'Event Management System',
    tagline: 'An app where users can book an event by entering their details, and see a confirmation once the booking goes through.',
    description: 'A brief high-level explanation of the project. What it is and what makes it interesting.',
    problem: '[What real problem does this solve? Be specific — what frustrated you or someone else that led you to build this?]',
    solution: '[How did you approach the solution? What was technically interesting about it? What decisions did you make and why?]',
    learnings: '[What did you take away from this project? A new pattern, a library, a lesson about system design, or a mistake you won\'t make again?]',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Firebase' , 'Render' , 'Git'],
    demo: "https://event-planner-59239.web.app/",
    status: 'Live',
    layout: 'image-left',
    screenshot: '/proj1.png',
  },
  {
    id: 3,
    title: 'Elite Homes',
    tagline: ' A full-stack real estate platform enabling users to browse properties and sellers to manage listings with secure authentication and role-based access',
    description: 'A brief high-level explanation of the project. What it is and what makes it interesting.',
    problem: '[What problem does this solve?]',
    solution: '[How did you solve it?]',
    learnings: '[Key learnings from this project.]',
    tech: ['Java', 'JavaScript', 'Spring Boot', 'MySQL', 'Hibernate', 'Maven' , 'Git-Github'],
    github: 'https://github.com/surekhakini/elitehomes.git',
    status: 'Completed',
    layout: 'full-width',
    screenshot: '/proj3.jpeg',
  },
  {
    id: 4,
    title: 'Virtual Banking System(VBS)',
    tagline: 'A banking web app using Spring Boot and MySQL following MVC architecture',
    description: 'A brief high-level explanation of the project.',
    problem: '[What problem does this solve?]',
    solution: '[How did you solve it?]',
    learnings: '[Key learnings from this project.]',
    tech: ['Java', 'JavaScript', 'Spring Boot', 'MySQL', 'Hibernate', 'Maven' , 'Git-Github'],
    github: 'https://github.com/surekhakini/VBS.git',
    demo: null,
    status: 'Completed',
    layout: 'content-left',
    screenshot: '/proj4.jpeg',
  },
  {
    id: 5,
    title: 'Rivra',
    tagline: 'A responsive website for a fictional business to showcase services, brand identity, and offerings.',
    description: 'A brief high-level explanation of the project.',
    problem: '[What problem does this solve?]',
    solution: '[How did you solve it?]',
    learnings: '[Key learnings from this project.]',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Git-Github'],
    github: 'https://github.com/surekhakini/rivra-website.git',
    demo: null,
    status: 'Completed',
    layout: 'image-left',
    screenshot: '/proj5.jpeg',
  },
  {
    id: 6,
    title: 'HealthVerse',
    tagline: 'HealthVerse is a smart healthcare and elderly assistance app that provides patient monitoring, Alzheimer support, emergency alerts, doctor services, and location-based healthcare solutions through a user-friendly mobile platform.',
    description: 'A brief high-level explanation of the project.',
    problem: '[What problem does this solve?]',
    solution: '[How did you solve it?]',
    learnings: '[Key learnings from this project.]',
    tech: ['React Native', 'Node.js', 'MongoDB','Express.js','Expo'],
    github: 'https://github.com/Risa-2506/CEP-2026.git',
    demo: null,
    status: 'Completed',
    layout: 'image-left',
    screenshot: '/proj7.png',
  },
  {
    id: 7,
    title: 'TicTacToe',
    tagline: 'A cross-platform Tic Tac Toe mobile app using React Native and Expo with real-time game interactions.',
    description: 'A brief high-level explanation of the project. What it is and what makes it interesting.',
    problem: '[What problem does this solve?]',
    solution: '[How did you solve it?]',
    learnings: '[Key learnings from this project.]',
    tech: ['React Native', 'Expo', 'JavaScript', 'React Hooks', 'CSS'],
    demo: null,
    status: 'In Progress',
    layout: 'content-left',
    screenshot: '/proj2.png',
  },
]

function ProjectScreenshot({ projectNumber, screenshot, title }) {
  return (
    <div className="project-screenshot">
      <div className="project-screenshot__inner">
        <div className="project-screenshot__bar">
          <span />
          <span />
          <span />
        </div>
        <div className="project-screenshot__content">
          {screenshot ? (
            <img
              src={screenshot}
              alt={`${title} screenshot`}
              className="project-screenshot__image"
            />
          ) : (
            <div className="project-screenshot__placeholder">
              <svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" width="120">
                <rect x="12" y="20" width="100" height="8" rx="3" fill="rgba(59,130,246,0.2)"/>
                <rect x="12" y="36" width="160" height="5" rx="2" fill="rgba(255,255,255,0.07)"/>
                <rect x="12" y="48" width="130" height="5" rx="2" fill="rgba(255,255,255,0.07)"/>
                <rect x="12" y="68" width="216" height="64" rx="6" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.15)" strokeWidth="1"/>
                <rect x="24" y="80" width="80" height="6" rx="2" fill="rgba(255,255,255,0.1)"/>
                <rect x="24" y="94" width="120" height="4" rx="2" fill="rgba(255,255,255,0.06)"/>
                <rect x="24" y="106" width="100" height="4" rx="2" fill="rgba(255,255,255,0.06)"/>
                <rect x="24" y="118" width="60" height="12" rx="4" fill="rgba(59,130,246,0.25)"/>
              </svg>
              <p>Add screenshot here</p>
              <code className="project-screenshot__hint">public/projects/project-{projectNumber}.png</code>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }) {
  if (project.layout === 'full-width') {
    return (
      <FadeUp delay={0}>
        <div className="project-card project-card--full">
          <div className="project-card__full-inner">
            <div className="project-card__full-screenshot">
              <ProjectScreenshot projectNumber={project.id} screenshot={project.screenshot} title={project.title} />
            </div>
            <div className="project-card__full-content">
              <div className="project-card__header">
                <span className="project-card__number">0{project.id}</span>
              </div>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__tagline">{project.tagline}</p>

              <div className="project-card__tech">
                {project.tech.map((t, i) => (
                  <span key={i} className="project-card__tech-tag">{t}</span>
                ))}
              </div>

              <div className="project-card__actions">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-card__link project-card__link--github">
                    <FiGithub size={15} /> GitHub
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-card__link project-card__link--demo">
                    Live Demo <FiExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </FadeUp>
    )
  }

  const isReversed = project.layout === 'content-left'

  return (
    <FadeUp delay={0}>
      <div className={`project-card project-card--split ${isReversed ? 'project-card--reversed' : ''}`}>
        <div className="project-card__split-screenshot">
          <ProjectScreenshot projectNumber={project.id} screenshot={project.screenshot} title={project.title} />
        </div>
        <div className="project-card__split-content">
          <div className="project-card__header">
            <span className="project-card__number">0{project.id}</span>
          </div>
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__tagline">{project.tagline}</p>

          <div className="project-card__tech">
            {project.tech.map((t, i) => (
              <span key={i} className="project-card__tech-tag">{t}</span>
            ))}
          </div>

          <div className="project-card__actions">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-card__link project-card__link--github">
                <FiGithub size={15} /> GitHub
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-card__link project-card__link--demo">
                Live Demo <FiExternalLink size={13} />
              </a>
            )}
          </div>
        </div>
      </div>
    </FadeUp>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <FadeUp>
          <span className="section-label">Projects</span>
          <h2 className="projects__heading">Selected Work</h2>
          <p className="projects__subheading">
            Each project is a case study — what I built, why I built it, and what I learned.
          </p>
        </FadeUp>

        <div className="projects__list">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
