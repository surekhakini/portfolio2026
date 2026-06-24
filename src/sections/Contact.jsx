import React from 'react'
import { FadeUp } from '../components/AnimatedSection'
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi'
import './Contact.css'

const contactLinks = [
  {
    label: 'Email',
    value: 'surekhakini07@gmail.com',
    href: 'mailto:surekhakini07@gmail.com',
    icon: FiMail,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com',
    href: 'https://www.linkedin.com/in/surekha-kini-08a733370/',
    icon: FiLinkedin,
  },
  {
    label: 'GitHub',
    value: 'github.com',
    href: 'https://github.com/surekhakini',
    icon: FiGithub,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <FadeUp>
          <span className="section-label">Contact</span>
          <h2 className="contact__heading">Let's build something together.</h2>
          <p className="contact__subheading">
            Whether you have an internship opportunity, a project idea, or just want to connect —
            my inbox is open.
          </p>
        </FadeUp>

        <div className="contact__layout">
          {/* Left: Info */}
          <FadeUp delay={0}>
            <div className="contact__info">
              <div className="contact__links">
                {contactLinks.map((link, i) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={i}
                      href={link.href}
                      className="contact__link"
                      target={link.href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                    >
                      <div className="contact__link-icon">
                        <Icon size={18} />
                      </div>
                      <div className="contact__link-content">
                        <span className="contact__link-label">{link.label}</span>
                        <span className="contact__link-value">{link.value}</span>
                      </div>
                    </a>
                  )
                })}
              </div>

              <div className="contact__note">
                <p>I typically respond within 24–48 hours. For urgent matters, email is the fastest route.</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
