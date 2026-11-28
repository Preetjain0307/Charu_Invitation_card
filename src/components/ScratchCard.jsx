import React, { useState, useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';

export const ScratchCard = ({ revealDate = "02 • 02 • 2027" }) => {
  const canvasRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Draw gold foil gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#E5C07B');
    gradient.addColorStop(0.3, '#D4AF37');
    gradient.addColorStop(0.5, '#F9E7B9');
    gradient.addColorStop(0.7, '#C5A059');
    gradient.addColorStop(1, '#997328');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Subtle gold shimmer border & pattern
    ctx.strokeStyle = '#FAF8F5';
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, width - 8, height - 8);

    // Prompt text on foil
    ctx.font = 'bold 12px "Cinzel", serif';
    ctx.fillStyle = '#4A1525';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✨ SCRATCH TO REVEAL ✨', width / 2, height / 2);
  }, []);

  const scratch = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fill();

    // Check how much is scratched
    checkScratchedPercentage(ctx, canvas.width, canvas.height);
  };

  const checkScratchedPercentage = (ctx, width, height) => {
    try {
      const imageData = ctx.getImageData(0, 0, width, height);
      const pixels = imageData.data;
      let transparentCount = 0;
      for (let i = 3; i < pixels.length; i += 16) {
        if (pixels[i] === 0) transparentCount++;
      }
      const totalSampled = pixels.length / 16;
      if (transparentCount / totalSampled > 0.45) {
        setIsRevealed(true);
      }
    } catch (e) {
      // fallback
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      scratch(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleMouseMove = (e) => {
    if (isScratching) {
      scratch(e.clientX, e.clientY);
    }
  };

  return (
    <div className="relative w-64 h-24 mx-auto rounded-2xl overflow-hidden shadow-card-elevated border border-gold-antique/40 bg-white flex items-center justify-center select-none">
      {/* Revealed Content Underneath */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#FAF6EE] to-white px-4 text-center">
        <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-cinzel font-semibold mb-1">
          Wedding Date
        </span>
        <span className="font-serif text-2xl font-bold tracking-widest text-royal-maroon">
          {revealDate}
        </span>
        <span className="text-[10px] text-gold-deep font-cinzel tracking-wider mt-0.5">
          Tuesday • Takhatgarh
        </span>
      </div>

      {/* Gold Scratch Canvas */}
      {!isRevealed && (
        <canvas
          ref={canvasRef}
          width={256}
          height={96}
          className="absolute inset-0 cursor-pointer touch-none z-10"
          onMouseDown={() => setIsScratching(true)}
          onMouseUp={() => setIsScratching(false)}
          onMouseLeave={() => setIsScratching(false)}
          onMouseMove={handleMouseMove}
          onTouchStart={() => setIsScratching(true)}
          onTouchEnd={() => setIsScratching(false)}
          onTouchMove={handleTouchMove}
        />
      )}
    </div>
  );
};
