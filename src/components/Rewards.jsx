import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Gift, Star, Coffee, Crown } from 'lucide-react';

const Rewards = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const benefits = [
    {
      icon: Coffee,
      title: "Free Drinks",
      description: "Earn points for every purchase and redeem for free drinks"
    },
    {
      icon: Gift,
      title: "Birthday Treat",
      description: "Get a free drink on your birthday plus exclusive offers"
    },
    {
      icon: Star,
      title: "VIP Access",
      description: "Early access to new drinks and special events"
    },
    {
      icon: Crown,
      title: "Premium Perks",
      description: "Unlock exclusive rewards and personalized recommendations"
    }
  ];

  return (
    <section id="rewards" className="section rewards-section">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Rewards Program</h2>
          <p className="section-subtitle">Join our loyalty program and enjoy exclusive benefits</p>
        </motion.div>

        <div className="rewards-content">
          <motion.div
            className="rewards-benefits"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="benefit-card"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <div className="benefit-icon">
                  <benefit.icon />
                </div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-description">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="rewards-cta"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <div className="cta-content">
              <h3>Ready to Start Earning?</h3>
              <p>Join thousands of coffee lovers who are already earning rewards!</p>
              <motion.button
                className="btn btn-primary btn-glow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Gift className="btn-icon" />
                Join Rewards Program
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Rewards;
