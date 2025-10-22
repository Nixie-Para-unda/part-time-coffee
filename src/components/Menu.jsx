import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Filter, Search, Plus, Star } from 'lucide-react';

const Menu = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const menuItems = [
    {
      id: 1,
      name: "Espresso",
      description: "Rich, bold, and perfectly extracted",
      price: 4.50,
      category: "hot",
      image: "Espresso.png",
      rating: 4.9
    },
    {
      id: 2,
      name: "Cappuccino",
      description: "Classic Italian coffee with steamed milk foam",
      price: 5.25,
      category: "hot",
      image: "Cappucino.png",
      rating: 4.8
    },
    {
      id: 3,
      name: "Iced Latte",
      description: "Smooth cold brew with your choice of milk",
      price: 5.75,
      category: "cold",
      image: "Iced-Latte.png",
      rating: 4.7
    },
    {
      id: 4,
      name: "Croissant",
      description: "Freshly baked buttery pastry",
      price: 3.50,
      category: "food",
      image: "Croissant.png",
      rating: 4.6
    },
    {
      id: 5,
      name: "Americano",
      description: "Espresso with hot water for a clean, bold taste",
      price: 4.25,
      category: "hot",
      image: "Americano.png",
      rating: 4.8
    },
    {
      id: 6,
      name: "Mocha",
      description: "Rich chocolate and espresso with steamed milk",
      price: 5.95,
      category: "hot",
      image: "Mocha.png",
      rating: 4.7
    },
    {
      id: 7,
      name: "Cold Brew",
      description: "Smooth, refreshing cold-steeped coffee",
      price: 4.75,
      category: "cold",
      image: "Cold-brew.png",
      rating: 4.9
    },
    {
      id: 8,
      name: "Matcha Latte",
      description: "Premium matcha powder with steamed milk",
      price: 5.50,
      category: "hot",
      image: "Matcha-Latte.png",
      rating: 4.8
    },
    {
      id: 9,
      name: "Frappuccino",
      description: "Blended coffee drink with ice and cream",
      price: 6.25,
      category: "cold",
      image: "Frappuccino.png",
      rating: 4.6
    },
    {
      id: 10,
      name: "Bagel & Cream Cheese",
      description: "Fresh bagel with house-made cream cheese",
      price: 4.95,
      category: "food",
      image: "Bagel-and-Cheese-Cream.png",
      rating: 4.5
    },
    {
      id: 11,
      name: "Macchiato",
      description: "Espresso 'marked' with a dollop of foam",
      price: 4.75,
      category: "hot",
      image: "Macchiato.png",
      rating: 4.7
    },
    {
      id: 12,
      name: "Iced Tea",
      description: "Refreshing house-blend iced tea",
      price: 3.25,
      category: "cold",
      image: "Iced-Tea.png",
      rating: 4.4
    }
  ];

  const filters = [
    { id: 'all', label: 'All Items' },
    { id: 'hot', label: 'Hot Drinks' },
    { id: 'cold', label: 'Cold Drinks' },
    { id: 'food', label: 'Food' }
  ];

  const filteredItems = menuItems.filter(item => {
    const matchesFilter = activeFilter === 'all' || item.category === activeFilter;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="menu" className="section menu-section">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Our Menu</h2>
          <p className="section-subtitle">Carefully crafted beverages and treats</p>
        </motion.div>

        <motion.div
          className="menu-controls"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="search-bar">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-buttons">
            {filters.map((filter) => (
              <motion.button
                key={filter.id}
                className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Filter className="filter-icon" />
                {filter.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="menu-grid"
          layout
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                className="menu-card"
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -5 }}
              >
                <div className="card-image">
                  <img 
                    src={`/images/menu/${item.image}`} 
                    alt={item.name}
                    className="item-image"
                  />
                </div>

                <div className="card-content">
                  <div className="card-header">
                    <h3 className="item-name">{item.name}</h3>
                    <span className="item-price">${item.price}</span>
                  </div>

                  <p className="item-description">{item.description}</p>

                  <div className="card-footer">
                    <div className="rating">
                      <Star className="star-icon filled" />
                      <span>{item.rating}</span>
                    </div>

                    <motion.button
                      className="add-btn"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Plus className="plus-icon" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
