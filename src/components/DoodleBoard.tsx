import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Eraser, Trash2, Download, Palette } from 'lucide-react';

export default function DoodleBoard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#F72585');
  const [brushSize, setBrushSize] = useState(5);
  const [tool, setTool] = useState<'brush' | 'eraser'>('brush');

  const colors = [
    '#F72585', '#7209B7', '#3A0CA3', '#4361EE', '#4CC9F0',
    '#4CAF50', '#FFD60A', '#FF9F1C', '#000000', '#FFFFFF'
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set initial canvas size
    const resizeCanvas = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        // Save current content
        const tempImage = ctx.getImageData(0, 0, canvas.width, canvas.height);
        canvas.width = rect.width;
        canvas.height = rect.height;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.putImageData(tempImage, 0, 0);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let x, y;

    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color;
    ctx.lineWidth = brushSize;
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let x, y;

    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'my-doodle.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="flex flex-col items-center p-4 w-full max-w-4xl mx-auto">
      <div className="flex flex-wrap justify-center gap-4 mb-6 bg-white p-4 rounded-3xl shadow-lg w-full">
        <div className="flex gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => { setColor(c); setTool('brush'); }}
              className={`w-8 h-8 rounded-full border-2 transition-transform ${color === c && tool === 'brush' ? 'scale-125 border-gray-400' : 'border-transparent'}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        
        <div className="h-8 w-px bg-gray-200 mx-2" />

        <div className="flex gap-3">
          <button
            onClick={() => setTool('brush')}
            className={`p-2 rounded-xl bouncy ${tool === 'brush' ? 'bg-kid-blue text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            <Palette size={24} />
          </button>
          <button
            onClick={() => setTool('eraser')}
            className={`p-2 rounded-xl bouncy ${tool === 'eraser' ? 'bg-kid-blue text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            <Eraser size={24} />
          </button>
          <button
            onClick={clearCanvas}
            className="p-2 rounded-xl bg-gray-100 text-gray-600 bouncy hover:bg-red-100 hover:text-red-500"
          >
            <Trash2 size={24} />
          </button>
          <button
            onClick={downloadImage}
            className="p-2 rounded-xl bg-gray-100 text-gray-600 bouncy hover:bg-green-100 hover:text-green-500"
          >
            <Download size={24} />
          </button>
        </div>

        <div className="flex items-center gap-3 ml-4">
          <span className="text-sm font-bold text-gray-500">Size</span>
          <input
            type="range"
            min="1"
            max="50"
            value={brushSize}
            onChange={(e) => setBrushSize(parseInt(e.target.value))}
            className="w-24 accent-kid-blue"
          />
        </div>
      </div>

      <div className="w-full aspect-video bg-white rounded-3xl shadow-2xl border-8 border-kid-yellow overflow-hidden touch-none">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="w-full h-full cursor-crosshair"
        />
      </div>
      
      <p className="mt-4 text-gray-500 font-medium">Draw something amazing! 🎨</p>
    </div>
  );
}
