import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Coffee, Users, Award, Leaf } from 'lucide-react';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const experiences = [
    {
      icon: Coffee,
      title: "Artisan Roasting",
      description: "We roast our beans in small batches to ensure peak freshness and flavor"
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "Building connections through coffee, one cup at a time"
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized for excellence in coffee preparation and service"
    },
    {
      icon: Leaf,
      title: "Sustainable Sourcing",
      description: "Ethically sourced beans from certified sustainable farms"
    }
  ];

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">The Experience</h2>
          <p className="section-subtitle">What makes us special</p>
        </motion.div>

        <div className="experience-grid">
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              className="experience-card"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
            >
              <div className="card-icon">
                <experience.icon />
              </div>
              <h3 className="card-title">{experience.title}</h3>
              <p className="card-description">{experience.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
