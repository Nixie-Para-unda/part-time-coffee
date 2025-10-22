import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import FeaturedDrinks from './components/FeaturedDrinks';
import AboutUs from './components/AboutUs';
import Menu from './components/Menu';
import CoffeeQuiz from './components/CoffeeQuiz';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import Rewards from './components/Rewards';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    // Simulate loading time for smooth experience
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="loading-screen">
        <motion.div
          className="loading-coffee-cup"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="coffee-cup">
            <div className="coffee-liquid"></div>
            <div className="steam">
              <div className="steam-particle"></div>
              <div className="steam-particle"></div>
              <div className="steam-particle"></div>
            </div>
          </div>
        </motion.div>
        <motion.h1
          className="loading-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Part Time Coffee
        </motion.h1>
        <motion.p
          className="loading-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Brewing the perfect moment...
        </motion.p>
      </div>
    );
  }

  return (
    <div className="App">
      {/* Progress Bar */}
      <motion.div
        className="scroll-progress"
        style={{ width: progressWidth }}
      />
      
      <Navigation />
      <Hero />
      
      <div className="section-divider">
        <div className="section-divider-icon">☕</div>
      </div>
      
      <FeaturedDrinks />
      
      <div className="wave-divider"></div>
      
      <AboutUs />
      
      <div className="section-spacer"></div>
      
      <Menu />
      
      <div className="coffee-bean-pattern"></div>
      
      <CoffeeQuiz />
      
      <div className="section-divider">
        <div className="section-divider-icon">✨</div>
      </div>
      
      <Experience />
      
      <div className="wave-divider"></div>
      
      <Testimonials />
      
      <div className="section-spacer"></div>
      
      <Location />
      
      <div className="coffee-bean-pattern"></div>
      
      <Rewards />
      
      <div className="section-divider">
        <div className="section-divider-icon">🎁</div>
      </div>
      
      <Newsletter />
      
      <div className="wave-divider"></div>
      
      <Footer />
    </div>
  );
}

export default App;