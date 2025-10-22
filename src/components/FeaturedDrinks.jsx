import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Clock, Coffee } from 'lucide-react';

const FeaturedDrinks = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const featuredDrinks = [
    {
      id: 1,
      name: "Espresso",
      description: "Rich, bold, and perfectly extracted",
      price: "$4.50",
      image: "Espresso.png",
      rating: 4.9,
      prepTime: "2 min",
      isBestSeller: true,
      category: "Hot Drinks"
    },
    {
      id: 2,
      name: "Matcha Latte",
      description: "Premium matcha powder with steamed milk",
      price: "$5.50",
      image: "Matcha-Latte.png",
      rating: 4.8,
      prepTime: "3 min",
      isBestSeller: true,
      category: "Hot Drinks"
    },
    {
      id: 3,
      name: "Cold Brew",
      description: "Smooth, refreshing cold-steeped coffee",
      price: "$4.75",
      image: "Cold-brew.png",
      rating: 4.9,
      prepTime: "4 min",
      isBestSeller: false,
      category: "Cold Drinks"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="featured-drinks" className="section featured-drinks">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Featured Drinks</h2>
          <p className="section-subtitle">Discover our most loved creations</p>
        </motion.div>

        <motion.div
          className="featured-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {featuredDrinks.map((drink) => (
            <motion.div
              key={drink.id}
              className={`featured-card ${drink.isBestSeller ? 'best-seller' : ''}`}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              {drink.isBestSeller && (
                <div className="best-seller-badge">
                  <Star className="badge-icon" />
                  <span>Best Seller</span>
                </div>
              )}

              <div className="card-image">
                <img 
                  src={`/images/menu/${drink.image}`} 
                  alt={drink.name}
                  className="featured-drink-image"
                />
                <div className="card-overlay">
                  <motion.button
                    className="quick-view-btn"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    Quick View
                  </motion.button>
                </div>
              </div>

              <div className="card-content">
                <div className="card-header">
                  <h3 className="drink-name">{drink.name}</h3>
                  <span className="drink-price">{drink.price}</span>
                </div>

                <p className="drink-description">{drink.description}</p>

                <div className="card-footer">
                  <div className="rating">
                    <Star className="star-icon filled" />
                    <span className="rating-value">{drink.rating}</span>
                  </div>
                  
                  <div className="prep-time">
                    <Clock className="clock-icon" />
                    <span>{drink.prepTime}</span>
                  </div>
                </div>

                <motion.button
                  className="add-to-cart-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Coffee className="btn-icon" />
                  Add to Cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="featured-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <motion.button
            className="btn btn-primary btn-glow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Full Menu
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedDrinks;
