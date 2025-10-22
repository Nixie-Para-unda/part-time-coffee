import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Send, Gift } from 'lucide-react';

const Newsletter = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      // Here you would typically send the email to your backend
    }
  };

  return (
    <section id="newsletter" className="section newsletter-section">
      <div className="container">
        <motion.div
          ref={ref}
          className="newsletter-content"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="newsletter-text">
            <h2 className="newsletter-title">Stay in the Loop</h2>
            <p className="newsletter-subtitle">
              Get exclusive offers, new drink announcements, and coffee tips delivered to your inbox
            </p>
          </div>

          <motion.div
            className="newsletter-form-container"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {!isSubscribed ? (
              <form className="newsletter-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <Mail className="input-icon" />
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <motion.button
                  type="submit"
                  className="btn btn-primary btn-glow"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="btn-icon" />
                  Subscribe
                </motion.button>
              </form>
            ) : (
              <motion.div
                className="success-message"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Gift className="success-icon" />
                <h3>Welcome to our coffee family!</h3>
                <p>Check your email for a special welcome offer.</p>
                <motion.button
                  className="btn btn-secondary"
                  onClick={() => setIsSubscribed(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Subscribe Another Email
                </motion.button>
              </motion.div>
            )}

            <div className="newsletter-benefits">
              <div className="benefit">
                <span className="benefit-icon">🎁</span>
                <span>10% off your first order</span>
              </div>
              <div className="benefit">
                <span className="benefit-icon">☕</span>
                <span>Exclusive drink previews</span>
              </div>
              <div className="benefit">
                <span className="benefit-icon">📧</span>
                <span>Weekly coffee tips</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
