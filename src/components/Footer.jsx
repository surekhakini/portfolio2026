import React from 'react'
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi'
import './Footer.css'

const year = new Date().getFullYear()

const socials = [
  { icon: FiGithub, href: 'https://github.com/surekhakini', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/surekha-kini-08a733370/', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:surekhakini07@gmail.com', label: 'Email' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__left">
          <a href="#hero" className="footer__name">
            Surekha Kini
          </a>
          <p className="footer__tagline">CS Student & Developer</p>
        </div>

        <div className="footer__center">
          <p className="footer__copy">
            &copy; {year} Surekha Kini. All rights reserved.
          </p>
        </div>

        <div className="footer__right">
          <div className="footer__socials">
            {socials.map((s, i) => {
              const Icon = s.icon
              return (
                <a
                  key={i}
                  href={s.href}
                  className="footer__social"
                  aria-label={s.label}
                  target={s.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                >
                  <Icon size={16} />
                </a>
              )
            })}
          </div>

          <button className="footer__back-to-top" onClick={scrollToTop} aria-label="Back to top">
            <FiArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  )
}
