import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Star {
  x: number;
  y: number;
  size: number;
  speed: number;
  color: string;
}

export default function StarCatcher() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [timeLeft, setTimeLeft] = useState(30);
  
  const basketRef = useRef({ x: 0, width: 80, height: 20 });
  const starsRef = useRef<Star[]>([]);
  const animationRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const colors = ['#FFD60A', '#4CC9F0', '#F72585', '#7209B7', '#4CAF50'];

  const spawnStar = (canvasWidth: number) => {
    return {
      x: Math.random() * (canvasWidth - 30),
      y: -30,
      size: 20 + Math.random() * 15,
      speed: 2 + Math.random() * 3,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameState('playing');
    starsRef.current = [];
    lastTimeRef.current = performance.now();
  };

  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameState('gameover');
          clearInterval(timer);
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      basketRef.current.x = Math.max(0, Math.min(x - basketRef.current.width / 2, canvas.width - basketRef.current.width));
    };

    const handleTouchMove = (e: TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      basketRef.current.x = Math.max(0, Math.min(x - basketRef.current.width / 2, canvas.width - basketRef.current.width));
      e.preventDefault();
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });

    const update = (time: number) => {
      if (gameState !== 'playing') return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spawn stars
      if (Math.random() < 0.03) {
        starsRef.current.push(spawnStar(canvas.width));
      }

      // Draw and update stars
      for (let i = starsRef.current.length - 1; i >= 0; i--) {
        const star = starsRef.current[i];
        star.y += star.speed;

        // Draw Star
        ctx.fillStyle = star.color;
        ctx.beginPath();
        const cx = star.x + star.size / 2;
        const cy = star.y + star.size / 2;
        const spikes = 5;
        const outerRadius = star.size / 2;
        const innerRadius = star.size / 4;
        let rot = (Math.PI / 2) * 3;
        let x = cx;
        let y = cy;
        const step = Math.PI / spikes;

        ctx.moveTo(cx, cy - outerRadius);
        for (let j = 0; j < spikes; j++) {
          x = cx + Math.cos(rot) * outerRadius;
          y = cy + Math.sin(rot) * outerRadius;
          ctx.lineTo(x, y);
          rot += step;

          x = cx + Math.cos(rot) * innerRadius;
          y = cy + Math.sin(rot) * innerRadius;
          ctx.lineTo(x, y);
          rot += step;
        }
        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        ctx.fill();

        // Collision detection
        if (
          star.y + star.size >= canvas.height - basketRef.current.height &&
          star.x + star.size >= basketRef.current.x &&
          star.x <= basketRef.current.x + basketRef.current.width
        ) {
          setScore((s) => s + 1);
          starsRef.current.splice(i, 1);
        } else if (star.y > canvas.height) {
          starsRef.current.splice(i, 1);
        }
      }

      // Draw Basket
      ctx.fillStyle = '#7209B7';
      ctx.beginPath();
      ctx.roundRect(basketRef.current.x, canvas.height - basketRef.current.height, basketRef.current.width, basketRef.current.height, 10);
      ctx.fill();

      animationRef.current = requestAnimationFrame(update);
    };

    animationRef.current = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(animationRef.current);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('touchmove', handleTouchMove);
    };
  }, [gameState]);

  return (
    <div className="flex flex-col items-center p-4 w-full max-w-2xl mx-auto">
      <div className="flex justify-between w-full mb-4 items-center">
        <div className="text-2xl font-display text-kid-purple">Score: {score}</div>
        <div className="text-2xl font-display text-kid-pink">Time: {timeLeft}s</div>
      </div>

      <div className="relative w-full aspect-[4/3] bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-kid-blue cursor-none">
        <canvas
          ref={canvasRef}
          width={600}
          height={450}
          className="w-full h-full"
        />

        <AnimatePresence>
          {gameState === 'idle' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm"
            >
              <h2 className="text-4xl font-display text-white mb-6">Catch the Stars!</h2>
              <button
                onClick={startGame}
                className="bg-kid-yellow text-white p-6 rounded-full bouncy shadow-2xl"
              >
                <Play size={48} fill="white" />
              </button>
              <p className="text-white mt-4 font-medium">Move your mouse or finger to catch stars!</p>
            </motion.div>
          )}

          {gameState === 'gameover' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md"
            >
              <div className="bg-white p-8 rounded-3xl text-center shadow-2xl max-w-xs">
                <Trophy size={64} className="text-kid-yellow mx-auto mb-4" />
                <h2 className="text-3xl font-display text-kid-purple mb-2">Time's Up!</h2>
                <p className="text-xl mb-6">You caught <span className="font-bold text-kid-pink">{score}</span> stars!</p>
                <button
                  onClick={startGame}
                  className="bg-kid-blue text-white px-8 py-3 rounded-full text-xl font-bold bouncy flex items-center justify-center gap-2 w-full"
                >
                  <RotateCcw size={24} /> Play Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
