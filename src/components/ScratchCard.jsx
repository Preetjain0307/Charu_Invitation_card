import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';
import { prefersReducedMotion } from '../animations/gsapConfig';

const LOGICAL_W = 310;
const LOGICAL_H = 112;
const DPR = 2; // Crisp Retina resolution for mobile & desktop

export const ScratchCard = ({
  revealDate = '2 February 2027',
  subLabel = 'Prakash Farm House, Takhatgarh',
}) => {
  const foilCanvasRef = useRef(null);
  const particleCanvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  const [isRevealed, setIsRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);

  const triggerRevealCelebration = useCallback(() => {
    setIsRevealed(true);
    if (!prefersReducedMotion()) {
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.7 },
        colors: ['#D4AF37', '#F5E5C9', '#B68938', '#F6B8BE'],
      });
    }
  }, []);

  useEffect(() => {
    const canvas = foilCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    const gradient = ctx.createLinearGradient(0, 0, LOGICAL_W, LOGICAL_H);
    gradient.addColorStop(0, '#C59B49');
    gradient.addColorStop(0.25, '#F5E5C9');
    gradient.addColorStop(0.5, '#D4AF37');
    gradient.addColorStop(0.75, '#F3DFB9');
    gradient.addColorStop(1, '#9E7328');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Subtle metallic foil texture
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(92,64,24,0.07)';
      ctx.fillRect(Math.random() * LOGICAL_W, Math.random() * LOGICAL_H, 1.5, 1.5);
    }

    ctx.strokeStyle = 'rgba(255, 253, 248, 0.88)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(6, 6, LOGICAL_W - 12, LOGICAL_H - 12);

    ctx.font = 'bold 13px "Cinzel", serif';
    ctx.fillStyle = '#3B2408';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH THE CARD TO REVEAL', LOGICAL_W / 2, LOGICAL_H / 2);
  }, []);

  useEffect(() => {
    const pCanvas = particleCanvasRef.current;
    if (!pCanvas || prefersReducedMotion()) return;
    const pCtx = pCanvas.getContext('2d');
    pCtx.setTransform(DPR, 0, 0, DPR, 0, 0);

    const tick = () => {
      pCtx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
      const next = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.alpha -= 0.03;
        if (p.alpha > 0) {
          pCtx.globalAlpha = p.alpha;
          pCtx.fillStyle = p.color;
          pCtx.beginPath();
          pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          pCtx.fill();
          next.push(p);
        }
      }
      particlesRef.current = next;
      pCtx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const spawnParticles = (x, y) => {
    if (prefersReducedMotion()) return;
    const colors = ['#D4AF37', '#F5E5C9', '#FFF8E7', '#B68938'];
    for (let i = 0; i < 4; i++) {
      particlesRef.current.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 2.5,
        vy: (Math.random() - 0.8) * 2.2,
        size: 1.5 + Math.random() * 2,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  };

  const checkScratchedPercentage = (ctx, pixelW, pixelH) => {
    try {
      const imageData = ctx.getImageData(0, 0, pixelW, pixelH);
      const pixels = imageData.data;
      let transparentCount = 0;
      let totalSampled = 0;
      for (let i = 3; i < pixels.length; i += 32) {
        totalSampled++;
        if (pixels[i] === 0) transparentCount++;
      }
      const ratio = transparentCount / Math.max(totalSampled, 1);

      if (ratio >= 0.6) {
        triggerRevealCelebration();
      }
    } catch {
      // Ignore readback errors
    }
  };

  const scratchAt = (clientX, clientY) => {
    const canvas = foilCanvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * LOGICAL_W;
    const y = ((clientY - rect.top) / rect.height) * LOGICAL_H;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    spawnParticles(x, y);
    checkScratchedPercentage(ctx, canvas.width, canvas.height);
  };

  return (
    <div className="w-full max-w-[310px] mx-auto flex flex-col items-center">
      <div className="relative w-full h-28 rounded-xl overflow-hidden shadow-sm border border-[#B68938]/65 bg-[#FFFDF8] select-none">
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#FFFDF8] to-[#F8ECDA] px-3 text-center">
          <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.22em] text-[#8E6425] font-cinzel font-semibold">
            <Sparkles className="w-3 h-3" />
            Save The Date
          </span>
          <span className="font-script text-2xl sm:text-[26px] text-[#7A4F12] leading-tight mt-0.5">
            {revealDate}
          </span>
          <span className="text-xs font-serif italic text-[#5C4018]">
            {subLabel}
          </span>
        </div>

        {!isRevealed && (
          <canvas
            ref={foilCanvasRef}
            width={LOGICAL_W * DPR}
            height={LOGICAL_H * DPR}
            className="absolute inset-0 w-full h-full cursor-pointer touch-none z-10"
            aria-label="Scratch the card to reveal the wedding date"
            onMouseDown={(e) => {
              setIsScratching(true);
              scratchAt(e.clientX, e.clientY);
            }}
            onMouseUp={() => setIsScratching(false)}
            onMouseLeave={() => setIsScratching(false)}
            onMouseMove={(e) => {
              if (isScratching) scratchAt(e.clientX, e.clientY);
            }}
            onTouchStart={(e) => {
              setIsScratching(true);
              if (e.touches[0]) scratchAt(e.touches[0].clientX, e.touches[0].clientY);
            }}
            onTouchEnd={() => setIsScratching(false)}
            onTouchMove={(e) => {
              if (e.touches[0]) scratchAt(e.touches[0].clientX, e.touches[0].clientY);
            }}
          />
        )}

        <canvas
          ref={particleCanvasRef}
          width={LOGICAL_W * DPR}
          height={LOGICAL_H * DPR}
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
