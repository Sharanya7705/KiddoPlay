import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { RefreshCw, Trophy } from 'lucide-react';

const EMOJIS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮'];

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function MemoryGame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const initializeGame = () => {
    const shuffledEmojis = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffledEmojis);
    setFlippedCards([]);
    setMoves(0);
    setIsWon(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlippedCards = [...flippedCards, id];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves(m => m + 1);
      const [firstId, secondId] = newFlippedCards;
      
      if (cards[firstId].emoji === cards[secondId].emoji) {
        setTimeout(() => {
          const matchedCards = [...newCards];
          matchedCards[firstId].isMatched = true;
          matchedCards[secondId].isMatched = true;
          setCards(matchedCards);
          setFlippedCards([]);
          
          if (matchedCards.every(card => card.isMatched)) {
            setIsWon(true);
            confetti({
              particleCount: 150,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#4CC9F0', '#7209B7', '#F72585', '#FFD60A']
            });
          }
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...newCards];
          resetCards[firstId].isFlipped = false;
          resetCards[secondId].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="flex flex-col items-center p-4">
      <div className="flex justify-between w-full max-w-md mb-6 items-center">
        <div className="text-2xl font-display text-kid-purple">Moves: {moves}</div>
        <button 
          onClick={initializeGame}
          className="bg-kid-blue text-white p-2 rounded-full bouncy shadow-lg"
        >
          <RefreshCw size={24} />
        </button>
      </div>

      <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-2xl w-full">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCardClick(card.id)}
            className={`aspect-square rounded-2xl cursor-pointer flex items-center justify-center text-4xl shadow-md transition-colors duration-300 ${
              card.isFlipped || card.isMatched 
                ? 'bg-white border-4 border-kid-blue' 
                : 'bg-kid-purple text-white'
            }`}
          >
            {card.isFlipped || card.isMatched ? card.emoji : '?'}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {isWon && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 p-4"
          >
            <div className="bg-white rounded-3xl p-8 flex flex-col items-center shadow-2xl text-center max-w-sm w-full">
              <div className="bg-kid-yellow p-4 rounded-full mb-4 animate-bounce">
                <Trophy size={64} className="text-white" />
              </div>
              <h2 className="text-4xl font-display text-kid-purple mb-2">You Won!</h2>
              <p className="text-xl text-gray-600 mb-6">You matched all the animals in {moves} moves!</p>
              <button
                onClick={initializeGame}
                className="bg-kid-pink text-white px-8 py-3 rounded-full text-xl font-bold bouncy shadow-lg w-full"
              >
                Play Again!
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
