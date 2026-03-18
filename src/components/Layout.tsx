import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Home, Trophy, User } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onHomeClick: () => void;
}

export default function Layout({ children, onHomeClick }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <button 
            onClick={onHomeClick}
            className="flex items-center gap-2 bouncy"
          >
            <div className="bg-kid-pink p-2 rounded-2xl shadow-lg rotate-3">
              <Sparkles className="text-white" size={28} />
            </div>
            <span className="text-3xl font-display text-kid-purple tracking-tight">KiddoPlay</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-kid-yellow/20 px-4 py-2 rounded-full border border-kid-yellow/30">
              <Trophy size={20} className="text-kid-orange" />
              <span className="font-bold text-kid-orange">1,250 Stars</span>
            </div>
            <button className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-500 bouncy">
              <User size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-kid-blue/10 rounded-full blur-3xl -z-10 animate-float" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-kid-pink/10 rounded-full blur-3xl -z-10 animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-kid-yellow/5 rounded-full blur-[100px] -z-10" />

        <div className="max-w-7xl mx-auto px-4 py-8">
          {children}
        </div>
      </main>

      {/* Navigation Bar (Mobile) */}
      <nav className="sm:hidden bg-white border-t border-gray-100 h-20 flex items-center justify-around px-4">
        <button onClick={onHomeClick} className="flex flex-col items-center gap-1 text-kid-purple">
          <Home size={24} />
          <span className="text-xs font-bold">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <Trophy size={24} />
          <span className="text-xs font-bold">Awards</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <User size={24} />
          <span className="text-xs font-bold">Profile</span>
        </button>
      </nav>

      {/* Footer */}
      <footer className="hidden sm:block py-8 text-center text-gray-400 text-sm">
        <p>© 2026 KiddoPlay Universe • Made with ❤️ for kids</p>
      </footer>
    </div>
  );
}
