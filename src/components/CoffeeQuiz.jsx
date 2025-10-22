import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Coffee, Heart, Star } from 'lucide-react';

const CoffeeQuiz = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      id: 1,
      question: "What time of day do you usually drink coffee?",
      options: [
        { id: 'morning', label: 'Early Morning', icon: '🌅' },
        { id: 'midday', label: 'Midday Break', icon: '☀️' },
        { id: 'afternoon', label: 'Afternoon Pick-me-up', icon: '🌤️' },
        { id: 'evening', label: 'Evening Relaxation', icon: '🌙' }
      ]
    },
    {
      id: 2,
      question: "How do you prefer your coffee strength?",
      options: [
        { id: 'mild', label: 'Mild & Smooth', icon: '🥛' },
        { id: 'medium', label: 'Balanced', icon: '☕' },
        { id: 'strong', label: 'Bold & Intense', icon: '🔥' },
        { id: 'extra-strong', label: 'Extra Strong', icon: '⚡' }
      ]
    },
    {
      id: 3,
      question: "What's your ideal coffee experience?",
      options: [
        { id: 'comfort', label: 'Comfort & Warmth', icon: '🏠' },
        { id: 'energy', label: 'Energy Boost', icon: '⚡' },
        { id: 'social', label: 'Social Gathering', icon: '👥' },
        { id: 'indulgence', label: 'Indulgent Treat', icon: '✨' }
      ]
    }
  ];

  const results = {
    'morning-mild-comfort': {
      drink: 'Golden Latte',
      description: 'A warm, comforting start to your day with turmeric and oat milk',
      icon: '🥛'
    },
    'morning-medium-energy': {
      drink: 'Signature Cappuccino',
      description: 'Perfect balance of espresso and steamed milk for sustained energy',
      icon: '☕'
    },
    'afternoon-strong-social': {
      drink: 'Iced Caramel Macchiato',
      description: 'Bold cold brew perfect for sharing with friends',
      icon: '🧊'
    },
    'default': {
      drink: 'Signature Espresso',
      description: 'Our house blend - rich, bold, and perfectly crafted',
      icon: '☕'
    }
  };

  const handleAnswer = (answerId) => {
    const newAnswers = { ...answers, [currentQuestion]: answerId };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
  };

  const getResult = () => {
    const answerKey = Object.values(answers).join('-');
    return results[answerKey] || results.default;
  };

  return (
    <section id="quiz" className="section coffee-quiz">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Find Your Perfect Cup</h2>
          <p className="section-subtitle">Take our coffee personality quiz</p>
        </motion.div>

        <motion.div
          className="quiz-container"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key="quiz"
                className="quiz-content"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <div className="quiz-progress">
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: '0%' }}
                      animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <span className="progress-text">
                    Question {currentQuestion + 1} of {questions.length}
                  </span>
                </div>

                <div className="question-content">
                  <h3 className="question-text">
                    {questions[currentQuestion].question}
                  </h3>

                  <div className="options-grid">
                    {questions[currentQuestion].options.map((option) => (
                      <motion.button
                        key={option.id}
                        className="option-card"
                        onClick={() => handleAnswer(option.id)}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <div className="option-icon">{option.icon}</div>
                        <span className="option-label">{option.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                className="quiz-result"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                <div className="result-content">
                  <div className="result-icon">{getResult().icon}</div>
                  <h3 className="result-drink">{getResult().drink}</h3>
                  <p className="result-description">{getResult().description}</p>
                  
                  <div className="result-actions">
                    <motion.button
                      className="btn btn-primary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Coffee className="btn-icon" />
                      Order This Drink
                    </motion.button>
                    <motion.button
                      className="btn btn-secondary"
                      onClick={resetQuiz}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Heart className="btn-icon" />
                      Take Quiz Again
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default CoffeeQuiz;
