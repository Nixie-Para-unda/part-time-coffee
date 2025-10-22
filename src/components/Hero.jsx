import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Coffee, Heart } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToNext = () => {
    const nextSection = document.getElementById('featured-drinks');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={heroRef} className="hero-section">
      {/* Background with Parallax */}
      <motion.div 
        className="hero-background"
        style={{ y }}
      >
        <div className="hero-overlay"></div>
        <div className="floating-elements">
          <motion.div
            className="coffee-bean bean-1"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ☕
          </motion.div>
          <motion.div
            className="coffee-bean bean-2"
            animate={{
              y: [0, -15, 0],
              rotate: [0, -15, 15, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          >
            ☕
          </motion.div>
          <motion.div
            className="coffee-bean bean-3"
            animate={{
              y: [0, -25, 0],
              rotate: [0, 20, -20, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          >
            ☕
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div 
        className="hero-content"
        style={{ opacity }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="container">
          <div className="hero-text">
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Where Every Cup
              <br />
              <span className="highlight">Tells a Story</span>
            </motion.h1>

            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Coffee className="badge-icon" />
              <span>Premium Coffee Experience</span>
            </motion.div>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Experience the art of coffee brewing with our carefully curated selection 
              of premium beans from around the world. Each sip is a journey of flavor, 
              crafted with passion and served with love.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <motion.button
                className="btn btn-primary btn-glow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToNext}
              >
                Explore Our Menu
              </motion.button>
              <motion.button
                className="btn btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Heart className="btn-icon" />
                Our Story
              </motion.button>
            </motion.div>

            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0 }}
            >
              <Coffee className="badge-icon" />
              <span>Premium Coffee Experience</span>
            </motion.div>

            <motion.div
              className="hero-stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="stat">
                <span className="stat-number">9+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">25+</span>
                <span className="stat-label">Coffee Varieties</span>
              </div>
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Happy Customers</span>
              </div>
            </motion.div>
          </div>

          {/* Coffee Cup Animation */}
          <motion.div
            className="hero-coffee-cup"
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          >
            <div className="coffee-cup-container">
              <div className="coffee-cup">
                <div className="cup-body">
                  <div className="coffee-liquid">
                    <div className="liquid-surface"></div>
                  </div>
                  <div className="cup-handle"></div>
                </div>
                <div className="coffee-lid"></div>
                <div className="steam-container">
                  <motion.div
                    className="steam steam-1"
                    animate={{
                      opacity: [0, 1, 0],
                      y: [0, -30, -60],
                      scale: [0.8, 1, 1.2],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <motion.div
                    className="steam steam-2"
                    animate={{
                      opacity: [0, 1, 0],
                      y: [0, -25, -50],
                      scale: [0.6, 1, 1.1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5
                    }}
                  />
                  <motion.div
                    className="steam steam-3"
                    animate={{
                      opacity: [0, 1, 0],
                      y: [0, -35, -70],
                      scale: [0.7, 1, 1.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="scroll-text"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Scroll to explore
        </motion.div>
        <motion.div
          className="scroll-arrow"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          onClick={scrollToNext}
        >
          <ChevronDown />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
