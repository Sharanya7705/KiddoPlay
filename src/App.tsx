import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Star, Palette, ArrowLeft, Sparkles } from 'lucide-react';
import Layout from './components/Layout';
import GameCard from './components/GameCard';
import MemoryGame from './components/MemoryGame';
import StarCatcher from './components/StarCatcher';
import DoodleBoard from './components/DoodleBoard';

type GameId = 'memory' | 'catcher' | 'doodle' | null;

export default function App() {
  const [activeGame, setActiveGame] = useState<GameId>(null);

  const games = [
    {
      id: 'memory' as const,
      title: 'Memory Match',
      description: 'Test your brain! Find all the matching pairs of cute animals.',
      icon: Brain,
      color: '#7209B7', // kid-purple
      component: MemoryGame
    },
    {
      id: 'catcher' as const,
      title: 'Star Catcher',
      description: 'Quick! Catch as many falling stars as you can in 30 seconds.',
      icon: Star,
      color: '#4CC9F0', // kid-blue
      component: StarCatcher
    },
    {
      id: 'doodle' as const,
      title: 'Doodle Board',
      description: 'Express your creativity! Draw, paint, and save your masterpieces.',
      icon: Palette,
      color: '#F72585', // kid-pink
      component: DoodleBoard
    }
  ];

  const ActiveGameComponent = games.find(g => g.id === activeGame)?.component;

  return (
    <Layout onHomeClick={() => setActiveGame(null)}>
      <AnimatePresence mode="wait">
        {!activeGame ? (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-12"
          >
            {/* Hero Section */}
            <section className="text-center space-y-4">
              <motion.div 
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="inline-block bg-kid-yellow/20 px-6 py-2 rounded-full border border-kid-yellow/30 text-kid-orange font-bold text-sm uppercase tracking-widest"
              >
                Welcome back, Explorer!
              </motion.div>
              <h1 className="text-5xl sm:text-7xl font-display text-gray-900 leading-tight">
                Ready for some <span className="text-kid-blue">Fun?</span>
              </h1>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                Choose a game below and start your adventure in the KiddoPlay Universe!
              </p>
            </section>

            {/* Games Grid */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {games.map((game, index) => (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GameCard
                    title={game.title}
                    description={game.description}
                    icon={game.icon}
                    color={game.color}
                    onClick={() => setActiveGame(game.id)}
                  />
                </motion.div>
              ))}
            </section>

            {/* Daily Challenge / Stats */}
            <section className="bg-white rounded-[3rem] p-8 shadow-xl border-b-8 border-black/5 flex flex-col md:flex-row items-center gap-8">
              <div className="bg-kid-purple/10 p-6 rounded-[2rem] animate-float">
                <Sparkles size={48} className="text-kid-purple" />
              </div>
              <div className="flex-grow text-center md:text-left">
                <h3 className="text-3xl font-display text-gray-800 mb-2">Daily Quest</h3>
                <p className="text-gray-500">Play all 3 games today to earn a special <span className="font-bold text-kid-purple">Super Star Badge!</span></p>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-300">
                    {i}
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="game-view"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-8"
          >
            {/* Game Header */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setActiveGame(null)}
                className="flex items-center gap-2 text-gray-500 hover:text-kid-purple font-bold transition-colors bouncy"
              >
                <ArrowLeft size={24} />
                <span>Back to Games</span>
              </button>
              
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md"
                  style={{ backgroundColor: games.find(g => g.id === activeGame)?.color }}
                >
                  {React.createElement(games.find(g => g.id === activeGame)?.icon || Brain, { size: 20 })}
                </div>
                <h2 className="text-3xl font-display text-gray-800">
                  {games.find(g => g.id === activeGame)?.title}
                </h2>
              </div>
            </div>

            {/* Game Container */}
            <div className="bg-white/50 backdrop-blur-sm rounded-[3rem] p-4 sm:p-8 shadow-2xl border-4 border-white min-h-[500px] flex items-center justify-center">
              {ActiveGameComponent && <ActiveGameComponent />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
