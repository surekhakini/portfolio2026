import React from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiDownload, FiMapPin, FiBriefcase } from 'react-icons/fi'
import photo from '../../photo.jpeg'
import './Hero.css'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero__grid">
          {/* Left Side */}
          <motion.div
            className="hero__content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status Badges */}
            <motion.div className="hero__badges" variants={itemVariants}>
              <span className="badge badge--green">
                <span className="badge__dot" />
                Open To Internship
              </span>
              <span className="badge badge--neutral">
                <FiMapPin size={11} />
                [Mumbai, India]
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1 className="hero__heading" variants={itemVariants}>
              Building software<br />
              <span className="hero__heading-accent">that matters.</span>
            </motion.h1>

            {/* Sub-heading */}
            <motion.p className="hero__name" variants={itemVariants}>
              Surekha Kini — Computer Engineering Student & Developer
            </motion.p>

            {/* Introduction */}
            <motion.p className="hero__intro" variants={itemVariants}>
              I'm a Computer Engineering student interested in building clean,
              performant software. I focus on backend systems and full-stack web development. Currently seeking
              internship opportunities to contribute to meaningful products.
            </motion.p>

            {/* CTAs */}
            <motion.div className="hero__actions" variants={itemVariants}>
              <a href="#projects" className="btn btn--primary">
                View Projects
                <FiArrowRight size={16} />
              </a>
              
                
                
             
            </motion.div>

            {/* Social proof / quick stats */}
            <motion.div className="hero__stats" variants={itemVariants}>
              <div className="hero__stat">
                <span className="hero__stat-value">[5]+</span>
                <span className="hero__stat-label">Projects Built</span>
              </div>
              <div className="hero__stat-divider" />
              <div className="hero__stat">
                <span className="hero__stat-value">[8.503]</span>
                <span className="hero__stat-label">CGPA</span>
              </div>
              <div className="hero__stat-divider" />
              <div className="hero__stat">
                <span className="hero__stat-value">[5]+</span>
                <span className="hero__stat-label">Achievements</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side — Photo Frame */}
          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="hero__frame">
              {/* Blueprint grid — signature design element */}
              <div className="hero__frame-grid" aria-hidden="true">
                {Array.from({ length: 100 }).map((_, i) => (
                  <div key={i} className="hero__frame-cell" />
                ))}
              </div>

              {/* Photo placeholder */}
              <div className="hero__photo-wrap">
                <img
                  src={photo}
                  alt="Surekha Kini"
                  className="hero__photo-image"
                />
              </div>

              {/* Corner accents */}
              <div className="hero__frame-corner hero__frame-corner--tl" aria-hidden="true" />
              <div className="hero__frame-corner hero__frame-corner--tr" aria-hidden="true" />
              <div className="hero__frame-corner hero__frame-corner--bl" aria-hidden="true" />
              <div className="hero__frame-corner hero__frame-corner--br" aria-hidden="true" />

              {/* Floating info card */}
              <motion.div
                className="hero__info-card"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                <FiBriefcase size={14} className="hero__info-card-icon" />
                <div>
                  <p className="hero__info-card-title">Currently</p>
                  <p className="hero__info-card-value">Don Bosco Institute of Technology, Kurla</p>
                  <p className="hero__info-card-subvalue">Year 3</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="hero__fade" aria-hidden="true" />
    </section>
  )
}
