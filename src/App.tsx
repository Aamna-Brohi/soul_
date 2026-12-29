import { useEffect, useState } from 'react'
import { ArrowRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { motion } from 'framer-motion'
import './App.css'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Our Work', href: '#work' },
  { label: 'Project', href: '#project' },
  { label: 'Contact', href: '#contact' },
]

const focusAreas = [
  {
    label: '01 · Climate',
    title: 'Climate Resilience',
    description:
      'Supporting communities through extreme heat, climate-related challenges and locally responsive initiatives.',
    image:
      'https://images.unsplash.com/photo-1496449903678-68ddcb189a24?auto=format&fit=crop&w=900&q=82',
  },
  {
    label: '02 · Health',
    title: 'Women and Community Health',
    description:
      'Supporting access to essential health awareness and community-based services.',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=82',
  },
  {
    label: '03 · Participation',
    title: 'Women and Youth Empowerment',
    description:
      'Creating opportunities for skills development, participation and leadership.',
    image:
      'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=82',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="nav-wrap">
          <a className="wordmark" href="#top" aria-label="SOUL — home" onClick={closeMenu}>
            <img src="/soul-mark.png" alt="" />
            <span className="wordmark-copy">
              <strong>SOUL</strong>
              <small>Collective Action for Social Change</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a className="nav-cta" href="#contact">
              Get in Touch
            </a>
          </nav>

          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <div id="mobile-menu" className={`mobile-nav${menuOpen ? ' is-open' : ''}`}>
          <nav aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Get in Touch
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-inner content-width">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="location-label">JACOBABAD, SINDH · PAKISTAN</p>
              <h1>
                Local voices.
                <br />
                Meaningful change.
              </h1>
              <p className="hero-lead">
                SOUL is a community-rooted organization working to strengthen rights,
                expand opportunities and build more resilient communities in Jacobabad.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  Discover Our Work
                </a>
                <a className="text-link" href="#project">
                  Explore the Project <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <motion.figure
              className="hero-image"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
            >
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=88"
                alt="Community members gathered outdoors"
              />
            </motion.figure>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="content-width about-grid">
            <div>
              <p className="section-label">WHO WE ARE</p>
              <h2>
                Rooted in community.
                <br />
                Driven by purpose.
              </h2>
            </div>

            <div className="about-copy">
              <p>
                Society of United Leaders (SOUL) is a women-led, community-based
                non-governmental organization working in Jacobabad, Sindh.
              </p>
              <p>
                Established in 2010 and registered in 2014, SOUL works to strengthen
                civic awareness, expand opportunities for women and young people, and
                support communities in advocating for their rights.
              </p>
              <blockquote>
                “We believe every person deserves equality, dignity and the opportunity
                to participate in decisions that shape their lives.”
              </blockquote>

              <dl className="org-details">
                <div>
                  <dt>Established</dt>
                  <dd>2010</dd>
                </div>
                <div>
                  <dt>Registered</dt>
                  <dd>2014</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="content-width">
            <div className="section-heading">
              <p className="section-label">WHAT WE DO</p>
              <h2>Working where change begins.</h2>
              <p>
                Our work responds to the priorities of communities in Jacobabad, with
                a focus on women’s participation, community wellbeing and resilience.
              </p>
            </div>

            <div className="focus-grid">
              {focusAreas.map((area) => (
                <article className="focus-item" key={area.title}>
                  <div className="focus-image">
                    <img src={area.image} alt="" loading="lazy" />
                  </div>
                  <p className="focus-label">{area.label}</p>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="project section" id="project">
          <div className="content-width">
            <div className="project-header">
              <p className="section-label project-label">
                PROPOSED PROJECT · YOUTH RESILIENCE FUND
              </p>
              <div>
                <h2>Cool, Safe and Dignified</h2>
                <p className="project-subtitle">
                  Young Women Shaping Heat and Flood Planning in Jacobabad.
                </p>
              </div>
            </div>

            <div className="project-grid">
              <div className="project-copy">
                <p>
                  A proposed 15-month initiative to strengthen young women’s
                  participation in local heat and flood planning, improve dignity and
                  safety standards, and encourage more inclusive community decision-making.
                </p>
                <p>
                  The project aims to bring young women into conversations about the
                  safety, privacy and accessibility of cooling points, health facilities
                  and flood shelters in Jacobabad.
                </p>
                <a className="text-link project-link" href="#project-details">
                  Learn About the Initiative <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>

              <div className="project-targets" id="project-details">
                <p className="targets-label">Proposed targets</p>
                <dl>
                  <div>
                    <dt>45</dt>
                    <dd>Young women</dd>
                  </div>
                  <div>
                    <dt>3</dt>
                    <dd>Union councils</dd>
                  </div>
                  <div>
                    <dt>15</dt>
                    <dd>Sites to be assessed</dd>
                  </div>
                  <div>
                    <dt>15 months</dt>
                    <dd>Proposed duration</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="content-width contact-grid">
            <div>
              <p className="section-label">GET IN TOUCH</p>
              <h2>Start a conversation.</h2>
              <p>
                For organizational enquiries and project-related conversations,
                please contact SOUL directly.
              </p>
            </div>

            <address className="contact-details">
              <a href="mailto:abassnaich@gmail.com">
                <Mail size={18} aria-hidden="true" />
                <span>
                  <small>Email</small>
                  abassnaich@gmail.com
                </span>
              </a>
              <a href="tel:+923333733350">
                <Phone size={18} aria-hidden="true" />
                <span>
                  <small>Phone</small>
                  +92 333 3733350
                </span>
              </a>
              <div>
                <MapPin size={18} aria-hidden="true" />
                <span>
                  <small>Office</small>
                  SOUL Office, near Gaah Piri, Tower Road, Jacobabad.
                </span>
              </div>
            </address>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="content-width footer-inner">
          <div className="footer-brand">
            <img src="/soul-mark.png" alt="" />
            <span className="footer-brand-copy">
              <strong>SOUL</strong>
              <small>Society of United Leaders</small>
            </span>
          </div>
          <p>Jacobabad, Sindh, Pakistan</p>
          <p>© 2026 SOUL</p>
        </div>
      </footer>
    </div>
  )
}

export default App
