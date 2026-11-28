import React, { useState, useRef } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// Custom SVGs for Social Icons (clean, crisp circular badges matching official SGVU navbar)
const FacebookIcon = () => (
  <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const InstagramIcon = () => (
  <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689-.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
)

const LinkedinIcon = () => (
  <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
)

const TwitterIcon = () => (
  <svg width="11" height="11" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

const YoutubeIcon = () => (
  <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
)

const socialLinks = [
  { name: 'Facebook', icon: <FacebookIcon />, url: 'https://www.facebook.com/gyanviharuniversity' },
  { name: 'Instagram', icon: <InstagramIcon />, url: 'https://www.instagram.com/sureshgyanviharuniversity' },
  { name: 'LinkedIn', icon: <LinkedinIcon />, url: 'https://www.linkedin.com/school/suresh-gyan-vihar-university' },
  { name: 'Twitter', icon: <TwitterIcon />, url: 'https://twitter.com/SGVU_Jaipur' },
  { name: 'YouTube', icon: <YoutubeIcon />, url: 'https://www.youtube.com/@SGVUJaipur' }
]

const menuItems = [
  {
    title: 'About Us',
    links: [
      { label: 'About University', href: '#about' },
      { label: 'Why Suresh Gyan Vihar', href: '#why-choose' },
      { label: 'Approvals & Accreditations (NAAC "A+")', href: '#about' }
    ]
  },
  {
    title: 'Academics',
    links: [
      { label: 'B.Sc. Clinical Psychology (Hons.)', href: '#about' },
      { label: 'Curriculum & What You Learn', href: '#learn' },
      { label: 'Course Structure & Details', href: '#course-details' }
    ]
  },
  {
    title: 'Admission',
    links: [
      { label: 'Apply Now 2026–27', href: '#apply-form' },
      { label: 'Eligibility & Entrance Syllabus', href: '#course-details' },
      { label: 'Fee Structure (₹1,00,000 / Sem)', href: '#course-details' },
      { label: 'Admissions FAQs', href: '#faq' }
    ]
  },
  {
    title: 'Student Enrichment',
    links: [
      { label: 'Clinical Psychology Labs & Exposure', href: '#learn' },
      { label: 'Career Pathways & Roles', href: '#careers' },
      { label: 'RCI Alignment Advantage', href: '#about' }
    ]
  },
  {
    title: 'Campus',
    links: [
      { label: 'Explore SGVU Campus', href: '#campus' },
      { label: 'Campus Life & Facilities', href: '#campus' },
      { label: 'Psychology Laboratories', href: '#campus' }
    ]
  }
]

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileExpandedSection, setMobileExpandedSection] = useState(null)
  const timeoutRef = useRef(null)

  const handleMouseEnter = (title) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setOpenDropdown(title)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown(null)
    }, 150)
  }

  const scrollToApply = () => {
    setIsMobileMenuOpen(false)
    document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header style={{ 
      position: 'sticky', 
      top: 0, 
      zIndex: 100, 
      width: '100%',
      boxShadow: '0 4px 18px rgba(0, 0, 0, 0.08)' 
    }}>
      {/* 1. TOP BAR - Dark Black/Navy (#121921) */}
      <div style={{
        backgroundColor: '#121921',
        color: '#ffffff',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '6px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.82rem'
        }}>
          {/* Top Left Links */}
          <div style={{ display: 'flex', gap: '22px', alignItems: 'center' }}>
            <a 
              href="#about" 
              style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600, letterSpacing: '0.2px', opacity: 0.95 }}
              onMouseEnter={(e) => e.target.style.opacity = '1'}
              onMouseLeave={(e) => e.target.style.opacity = '0.95'}
            >
              Our Publications
            </a>
            <a 
              href="#campus" 
              style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600, letterSpacing: '0.2px', opacity: 0.95 }}
              onMouseEnter={(e) => e.target.style.opacity = '1'}
              onMouseLeave={(e) => e.target.style.opacity = '0.95'}
            >
              Alumni
            </a>
            <a 
              href="#course-details" 
              style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600, letterSpacing: '0.2px', opacity: 0.95 }}
              onMouseEnter={(e) => e.target.style.opacity = '1'}
              onMouseLeave={(e) => e.target.style.opacity = '0.95'}
            >
              Pay Fees
            </a>
          </div>

          {/* Top Right Social Media Badges */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#121921',
                  textDecoration: 'none',
                  transition: 'transform 0.15s ease, background-color 0.15s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.15)'
                  e.currentTarget.style.backgroundColor = '#caa827'
                  e.currentTarget.style.color = '#ffffff'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)'
                  e.currentTarget.style.backgroundColor = '#ffffff'
                  e.currentTarget.style.color = '#121921'
                }}
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVBAR - Crisp White (#ffffff) */}
      <nav style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid rgba(0, 0, 0, 0.06)'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          height: '70px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Brand Logo - Official Gyan Vihar Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <img 
              src="/sgvu_navbar_logo.png" 
              alt="Gyan Vihar Logo" 
              style={{ 
                height: '42px', 
                objectFit: 'contain'
              }} 
            />
          </a>

          {/* Desktop Navigation Links with Dropdowns */}
          <div className="desktop-links" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            {/* Home - Active Blue */}
            <a 
              href="#" 
              style={{ 
                textDecoration: 'none', 
                color: '#2563eb', 
                fontSize: '0.94rem', 
                fontWeight: 700 
              }}
            >
              Home
            </a>

            {/* Dropdown Items */}
            {menuItems.map((item) => (
              <div 
                key={item.title}
                onMouseEnter={() => handleMouseEnter(item.title)}
                onMouseLeave={handleMouseLeave}
                style={{ position: 'relative' }}
              >
                <button
                  type="button"
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    color: openDropdown === item.title ? '#2563eb' : '#1f2937',
                    fontSize: '0.94rem',
                    fontWeight: 600,
                    padding: '8px 0',
                    transition: 'color 0.2s ease'
                  }}
                >
                  <span>{item.title}</span>
                  <ChevronDown 
                    size={14} 
                    style={{ 
                      transition: 'transform 0.2s ease',
                      transform: openDropdown === item.title ? 'rotate(180deg)' : 'rotate(0deg)'
                    }} 
                  />
                </button>

                {/* Dropdown Card */}
                <AnimatePresence>
                  {openDropdown === item.title && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        minWidth: '240px',
                        backgroundColor: '#ffffff',
                        borderRadius: '12px',
                        padding: '10px 0',
                        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
                        border: '1px solid rgba(0, 0, 0, 0.06)',
                        zIndex: 110
                      }}
                    >
                      {item.links.map((sub, idx) => (
                        <a
                          key={idx}
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          style={{
                            display: 'block',
                            padding: '10px 18px',
                            color: '#334155',
                            textDecoration: 'none',
                            fontSize: '0.88rem',
                            fontWeight: 500,
                            transition: 'background-color 0.15s, color 0.15s'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#f8fafc'
                            e.target.style.color = '#2563eb'
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = 'transparent'
                            e.target.style.color = '#334155'
                          }}
                        >
                          {sub.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* Login Link */}
            <a 
              href="https://www.gyanvihar.org/login" 
              target="_blank"
              rel="noopener noreferrer"
              style={{ 
                textDecoration: 'none', 
                color: '#1f2937', 
                fontSize: '0.94rem', 
                fontWeight: 600,
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.color = '#2563eb'}
              onMouseLeave={(e) => e.target.style.color = '#1f2937'}
            >
              Login
            </a>
          </div>

          {/* Right Action: Golden Mustard "Get Started" Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <motion.button 
              onClick={scrollToApply}
              whileHover={{ scale: 1.03, backgroundColor: '#b8941f' }}
              whileTap={{ scale: 0.97 }}
              style={{ 
                backgroundColor: '#caa827', 
                color: '#ffffff', 
                border: 'none', 
                padding: '10px 24px', 
                borderRadius: '8px', 
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: '0.94rem',
                letterSpacing: '0.2px',
                boxShadow: '0 4px 14px rgba(202, 168, 39, 0.35)',
                transition: 'background-color 0.2s ease'
              }}
            >
              Get Started
            </motion.button>

            {/* Mobile Menu Toggle Button */}
            <div className="mobile-menu-toggle" style={{ display: 'none' }}>
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0f172a', padding: '4px' }}
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown Panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                backgroundColor: '#ffffff',
                borderTop: '1px solid #f1f5f9',
                borderBottom: '2px solid #e2e8f0',
                padding: '20px 24px 28px',
                overflow: 'hidden'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <a 
                  href="#" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ textDecoration: 'none', color: '#2563eb', fontSize: '1.02rem', fontWeight: 700 }}
                >
                  Home
                </a>

                {menuItems.map((item) => (
                  <div key={item.title} style={{ borderBottom: '1px solid #f8fafc', paddingBottom: '10px' }}>
                    <div 
                      onClick={() => setMobileExpandedSection(mobileExpandedSection === item.title ? null : item.title)}
                      style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        color: '#0f172a', 
                        fontSize: '1rem', 
                        fontWeight: 600,
                        cursor: 'pointer' 
                      }}
                    >
                      <span>{item.title}</span>
                      <ChevronDown 
                        size={16} 
                        style={{ 
                          transform: mobileExpandedSection === item.title ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s'
                        }} 
                      />
                    </div>
                    {mobileExpandedSection === item.title && (
                      <div style={{ marginTop: '8px', paddingLeft: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {item.links.map((sub, idx) => (
                          <a
                            key={idx}
                            href={sub.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            style={{ textDecoration: 'none', color: '#64748b', fontSize: '0.9rem' }}
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                <a 
                  href="https://www.gyanvihar.org/login" 
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none', color: '#0f172a', fontSize: '1rem', fontWeight: 600 }}
                >
                  Login
                </a>

                <button 
                  onClick={scrollToApply}
                  style={{ 
                    backgroundColor: '#caa827', 
                    color: 'white', 
                    border: 'none', 
                    padding: '13px', 
                    borderRadius: '8px', 
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontSize: '1rem',
                    marginTop: '8px'
                  }}
                >
                  Get Started (Apply Now)
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

export default Navbar
