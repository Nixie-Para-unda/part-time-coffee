import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const AboutUs = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="about" className="section about-us">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Our Story</h2>
          <p className="section-subtitle">From bean to cup, with passion</p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h3>Brewing Excellence Since 2015</h3>
            <p>
              At Part Time Coffee, we believe that great coffee doesn't have to be complicated. 
              Our journey began with a simple mission: to bring exceptional coffee to busy people 
              who appreciate quality but need convenience.
            </p>
            <p>
              We source our beans directly from sustainable farms across the globe, ensuring 
              fair trade practices and exceptional quality. Each batch is carefully roasted 
              to perfection, bringing out the unique characteristics of every origin.
            </p>
          </motion.div>

          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <img 
              src="/images/about/about.jpg" 
              alt="Part Time Coffee - Our Story"
              className="about-story-image"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
