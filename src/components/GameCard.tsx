import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface GameCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  onClick: () => void;
}

export default function GameCard({ title, description, icon: Icon, color, onClick }: GameCardProps) {
  return (
    <motion.button
      whileHover={{ y: -10, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="flex flex-col items-center p-6 rounded-[2.5rem] bg-white shadow-xl border-b-8 border-black/10 transition-all w-full text-left group overflow-hidden relative"
    >
      <div 
        className="absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full opacity-10 transition-transform group-hover:scale-150"
        style={{ backgroundColor: color }}
      />
      
      <div 
        className="w-20 h-20 rounded-3xl flex items-center justify-center mb-6 shadow-lg rotate-3 group-hover:rotate-0 transition-transform"
        style={{ backgroundColor: color }}
      >
        <Icon size={40} className="text-white" />
      </div>
      
      <h3 className="text-2xl font-display text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
      
      <div className="mt-6 w-full flex justify-end">
        <div 
          className="px-4 py-2 rounded-full text-white text-xs font-bold uppercase tracking-wider"
          style={{ backgroundColor: color }}
        >
          Play Now
        </div>
      </div>
    </motion.button>
  );
}
