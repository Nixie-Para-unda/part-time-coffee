import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Coffee, Phone, MapPin } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home', href: '#hero' },
    { id: 'menu', label: 'Menu', href: '#menu' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'quiz', label: 'Coffee Quiz', href: '#quiz' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'testimonials', label: 'Reviews', href: '#testimonials' },
    { id: 'location', label: 'Location', href: '#location' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <motion.nav
        className={`navigation ${isScrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="nav-container">
          {/* Logo */}
          <motion.div
            className="nav-logo"
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection('home')}
          >
            <Coffee className="logo-icon" />
            <span className="logo-text">Part Time Coffee</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="nav-menu desktop-menu">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => scrollToSection(item.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          {/* Contact Info */}
          <div className="nav-contact">
            <motion.a
              href="tel:+1234567890"
              className="contact-item"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Phone className="contact-icon" />
            </motion.a>
            <motion.a
              href="#location"
              className="contact-item"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scrollToSection('location')}
            >
              <MapPin className="contact-icon" />
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="mobile-menu-btn"
            onClick={toggleMobileMenu}
            whileTap={{ scale: 0.9 }}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              className="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-menu-header">
                <Coffee className="mobile-logo-icon" />
                <span className="mobile-logo-text">Part Time Coffee</span>
              </div>
              
              <div className="mobile-menu-items">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                    onClick={() => scrollToSection(item.id)}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>

              <div className="mobile-menu-footer">
                <motion.a
                  href="tel:+1234567890"
                  className="mobile-contact-btn"
                  whileTap={{ scale: 0.95 }}
                >
                  <Phone className="btn-icon" />
                  Call Us
                </motion.a>
                <motion.button
                  className="mobile-contact-btn"
                  onClick={() => scrollToSection('location')}
                  whileTap={{ scale: 0.95 }}
                >
                  <MapPin className="btn-icon" />
                  Find Us
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
