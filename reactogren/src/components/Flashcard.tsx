import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface FlashcardProps {
  question: string;
  answer: string;
}

export const Flashcard: React.FC<FlashcardProps> = ({ question, answer }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="flashcard-wrapper" onClick={() => setIsFlipped(!isFlipped)}>
      <motion.div
        className="flashcard-inner"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
      >
        <div className="flashcard-front">
          <p>{question}</p>
          <span className="hint">Tıkla ve Öğren</span>
        </div>
        <div className="flashcard-back">
          <p>{answer}</p>
        </div>
      </motion.div>

      <style>{`
        .flashcard-wrapper {
          perspective: 1000px;
          width: 100%;
          height: 200px;
          cursor: pointer;
        }
        .flashcard-inner {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }
        .flashcard-front, .flashcard-back {
          position: absolute;
          width: 100%;
          height: 100%;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: var(--shadow);
          background: var(--bg-secondary);
          border: 2px solid var(--accent-primary);
        }
        .flashcard-back {
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          color: white;
          transform: rotateY(180deg);
          border: none;
        }
        .hint {
          font-size: 0.7rem;
          margin-top: 1rem;
          opacity: 0.6;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
      `}</style>
    </div>
  );
};
