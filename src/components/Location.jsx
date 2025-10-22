import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

const Location = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const isOpen = () => {
    const now = new Date();
    const hour = now.getHours();
    return hour >= 6 && hour < 22; // Open 6 AM to 10 PM
  };

  return (
    <section id="location" className="section location-section">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Visit Us</h2>
          <p className="section-subtitle">Find us in the heart of the city</p>
        </motion.div>

        <div className="location-content">
          <motion.div
            className="location-info"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="info-card">
              <MapPin className="info-icon" />
              <div className="info-content">
                <h3>Address</h3>
                <p>123 Coffee Street<br />Downtown District<br />City, State 12345</p>
              </div>
            </div>

            <div className="info-card">
              <Clock className="info-icon" />
              <div className="info-content">
                <h3>Hours</h3>
                <div className="hours-list">
                  <div className="hours-item">
                    <span>Monday - Friday</span>
                    <span>6:00 AM - 10:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span>Saturday - Sunday</span>
                    <span>7:00 AM - 11:00 PM</span>
                  </div>
                </div>
                <div className={`status-indicator ${isOpen() ? 'open' : 'closed'}`}>
                  {isOpen() ? 'Open Now' : 'Closed'}
                </div>
              </div>
            </div>

            <div className="info-card">
              <Phone className="info-icon" />
              <div className="info-content">
                <h3>Contact</h3>
                <p>Phone: (555) 123-4567<br />Email: hello@tolentinocoffee.com</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="location-map"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="map-placeholder">
              <MapPin className="map-icon" />
              <p>Interactive Map</p>
              <p className="map-note">Click to open in Google Maps</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="contact-form"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <h3>Send us a message</h3>
          <form className="form">
            <div className="form-group">
              <input type="text" placeholder="Your Name" />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email" />
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows="4"></textarea>
            </div>
            <motion.button
              type="submit"
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail className="btn-icon" />
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Location;
