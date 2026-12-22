import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';
import { mediaConfig } from '../data/mediaConfig';
import { PatrikaDivider } from './PatrikaCardFrame';
import { GaneshIcon } from './Ornaments';
import { useScrollLock } from '../hooks/useScrollLock';

/**
 * Soft luminous floating golden bokeh orbs over the post-video Patrika Arch Hero.
 */
const GoldenBokeh = () => {
  if (prefersReducedMotion()) return null;
  const orbs = [
    { left: '14%', top: '26%', size: 'w-3 h-3', dur: 6.5, delay: 0 },
    { left: '48%', top: '18%', size: 'w-2.5 h-2.5', dur: 7.2, delay: 0.8 },
    { left: '78%', top: '28%', size: 'w-3.5 h-3.5', dur: 8.1, delay: 1.4 },
    { left: '28%', top: '58%', size: 'w-4 h-4', dur: 7.5, delay: 0.4 },
    { left: '66%', top: '62%', size: 'w-3 h-3', dur: 6.8, delay: 1.9 },
    { left: '38%', top: '76%', size: 'w-2.5 h-2.5', dur: 7.9, delay: 1.1 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 z-15 overflow-hidden" aria-hidden="true">
      {orbs.map((o, idx) => (
        <motion.span
          key={idx}
          style={{ left: o.left, top: o.top }}
          animate={{
            y: [0, -18, 0],
            opacity: [0.25, 0.72, 0.25],
            scale: [0.9, 1.18, 0.9],
          }}
          transition={{ duration: o.dur, repeat: Infinity, delay: o.delay, ease: 'easeInOut' }}
          className={`absolute ${o.size} rounded-full bg-[#FFF7E2]/80 blur-[1px] shadow-[0_0_12px_rgba(245,215,140,0.6)]`}
        />
      ))}
    </div>
  );
};

export const CinematicOpening = ({ onExplore }) => {
  const containerRef = useRef(null);
  const bandCanvasRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const seamGlowRef = useRef(null);
  const silkVeilRef = useRef(null);
  const videoRef = useRef(null);
  const headerRef = useRef(null);
  const namesTopRef = useRef(null);
  const footerCardRef = useRef(null);
  const hintRef = useRef(null);

  // Photorealistic dusty-rose satin bow assemblies
  const leftLoopRef = useRef(null);
  const rightLoopRef = useRef(null);
  const unifiedKnotRef = useRef(null);
  const leftSideGroupRef = useRef(null);
  const rightSideGroupRef = useRef(null);
  const leftSplitKnotRef = useRef(null);
  const rightSplitKnotRef = useRef(null);
  const charmWrapRef = useRef(null);

  const phys = useRef({
    leftKnotX: 0,
    leftKnotY: 0,
    rightKnotX: 0,
    rightKnotY: 0,
    strapDroop: 0,
    ribbonOpacity: 1,
    pearlOpacity: 1,
  });

  const dragStartY = useRef(null);
  const isAnimatingCurtain = useRef(false);

  // Flow: 'curtain' -> (untie + part + sheer silk dissolve) -> 'video' (opening-gate.mp4) -> 'hero' (patrika-hero-bg.jpg)
  const [phase, setPhase] = useState('curtain');
  const [videoStarted, setVideoStarted] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isUntying, setIsUntying] = useState(false);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const videoSrc = isMobile
    ? mediaConfig.openingGate.mobile
    : mediaConfig.openingGate.desktop;

  // Draw the dusty-rose satin straps + double draped pearl strands connected LIVE to moving knots
  const drawRibbonAndPearls = useCallback(() => {
    const canvas = bandCanvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    const ctx = canvas.getContext('2d');
    const st = phys.current;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const anchorY = h * 0.55;
    const baseKnotY = h * 0.56;

    const drawSide = (isLeft) => {
      const anchorX = isLeft ? -6 : w + 6;
      const kx = w * 0.5 + (isLeft ? st.leftKnotX : st.rightKnotX);
      const ky = baseKnotY + (isLeft ? st.leftKnotY : st.rightKnotY);
      const cpX = (anchorX + kx) * 0.5;
      const cpY = (anchorY + ky) * 0.5 + 6 + st.strapDroop * 18;

      const qPt = (t) => {
        const omt = 1 - t;
        return {
          x: omt * omt * anchorX + 2 * omt * t * cpX + t * t * kx,
          y: omt * omt * anchorY + 2 * omt * t * cpY + t * t * ky,
        };
      };

      // 1. Double draped freshwater pearl strands
      ctx.save();
      ctx.globalAlpha = st.pearlOpacity;
      const strands = [
        { extraDroop: 30, count: 15, radius: 2.6 },
        { extraDroop: 50, count: 17, radius: 2.8 },
      ];
      strands.forEach((strand) => {
        const pAnchorY = anchorY + 18;
        const pKnotY = ky + 14;
        const pCpY = (pAnchorY + pKnotY) * 0.5 + strand.extraDroop + st.strapDroop * 16;

        ctx.beginPath();
        ctx.moveTo(anchorX, pAnchorY);
        ctx.quadraticCurveTo(cpX, pCpY, kx, pKnotY);
        ctx.strokeStyle = 'rgba(182, 137, 56, 0.58)';
        ctx.lineWidth = 0.85;
        ctx.stroke();

        for (let i = 1; i <= strand.count; i++) {
          const t = i / (strand.count + 1);
          const omt = 1 - t;
          const px = omt * omt * anchorX + 2 * omt * t * cpX + t * t * kx;
          const py = omt * omt * pAnchorY + 2 * omt * t * pCpY + t * t * pKnotY;
          ctx.beginPath();
          ctx.arc(px, py, strand.radius, 0, Math.PI * 2);
          const pg = ctx.createRadialGradient(px - 0.9, py - 0.9, 0.4, px, py, strand.radius);
          pg.addColorStop(0, '#FFFFFF');
          pg.addColorStop(0.7, '#F7ECE6');
          pg.addColorStop(1, '#C5A08B');
          ctx.fillStyle = pg;
          ctx.fill();
        }
      });
      ctx.restore();

      // 2. Dusty-rose satin ribbon strap tapering into knot
      ctx.save();
      ctx.globalAlpha = st.ribbonOpacity;

      const steps = 16;
      const topPts = [];
      const botPts = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const pt = qPt(t);
        const ptNext = qPt(Math.min(1, t + 0.02));
        const ptPrev = qPt(Math.max(0, t - 0.02));
        const dx = ptNext.x - ptPrev.x;
        const dy = ptNext.y - ptPrev.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const s = ny >= 0 ? 1 : -1;
        const halfW = 16 * (1 - 0.32 * Math.pow(t, 1.8));
        topPts.push({ x: pt.x - nx * s * halfW, y: pt.y - ny * s * halfW });
        botPts.push({ x: pt.x + nx * s * halfW, y: pt.y + ny * s * halfW });
      }

      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
      for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i].x, botPts[i].y);
      ctx.closePath();

      const midPt = qPt(0.5);
      const grad = ctx.createLinearGradient(midPt.x, midPt.y - 18, midPt.x, midPt.y + 18);
      grad.addColorStop(0, '#8E575B');
      grad.addColorStop(0.28, '#EBCBCB');
      grad.addColorStop(0.58, '#C38A8E');
      grad.addColorStop(0.88, '#7A484C');
      grad.addColorStop(1, '#A97276');

      ctx.shadowColor = 'rgba(78, 42, 44, 0.28)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.shadowColor = 'transparent';
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
      ctx.strokeStyle = 'rgba(255, 244, 242, 0.65)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    };

    drawSide(true);
    drawSide(false);
    ctx.restore();
  }, []);

  const syncKnotAssemblies = useCallback(() => {
    const st = phys.current;
    if (leftSideGroupRef.current) {
      gsap.set(leftSideGroupRef.current, { x: st.leftKnotX, y: st.leftKnotY });
    }
    if (rightSideGroupRef.current) {
      gsap.set(rightSideGroupRef.current, { x: st.rightKnotX, y: st.rightKnotY });
    }
    if (unifiedKnotRef.current) {
      gsap.set(unifiedKnotRef.current, { y: (st.leftKnotY + st.rightKnotY) * 0.5 });
    }
    if (leftLoopRef.current) {
      gsap.set(leftLoopRef.current, { yPercent: -50, y: st.leftKnotY });
    }
    if (rightLoopRef.current) {
      gsap.set(rightLoopRef.current, { yPercent: -50, y: st.rightKnotY });
    }
  }, []);

  useEffect(() => {
    const canvas = bandCanvasRef.current;
    const wrap = containerRef.current;
    if (!canvas || !wrap || phase !== 'curtain') return;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = (wrap.offsetWidth || 430) * dpr;
      canvas.height = (wrap.offsetHeight || 780) * dpr;
      drawRibbonAndPearls();
      syncKnotAssemblies();
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [phase, drawRibbonAndPearls, syncKnotAssemblies]);

  // If video fails to load, gracefully transition to the hero image after a brief beat
  useEffect(() => {
    if (phase === 'video' && videoError) {
      const t = setTimeout(() => setPhase('hero'), 600);
      return () => clearTimeout(t);
    }
  }, [phase, videoError]);

  // Start playback smoothly once video mounts
  useEffect(() => {
    if ((phase === 'video' || videoStarted) && !videoError && videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.volume = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [phase, videoStarted, videoError]);

  /**
   * 1. Pull down & tighten bow loops
   * 2. Loops pull completely through knot
   * 3. Split-knot slide-off (left off left edge, right + charm off right edge)
   * 4. Typography dissolves, sunlit golden seam blooms, silk curtains glide apart
   * 5. Ultra-realistic sheer frosted silk veil softly dissolves & parts to reveal opening-gate.mp4 playing!
   * 6. When opening-gate.mp4 finishes -> shows the Patrika Hero Image (patrika-hero-bg.jpg)!
   */
  const runUntieTimeline = useCallback(() => {
    if (isAnimatingCurtain.current) return;
    isAnimatingCurtain.current = true;
    setIsUntying(true);
    setVideoStarted(true);
    // Silently unlock audio inside the user gesture so playback works reliably on mobile
    window.dispatchEvent(new Event('wedding:unlock-music'));

    if (prefersReducedMotion()) {
      window.dispatchEvent(new Event('wedding:start-music'));
      setPhase(videoError ? 'hero' : 'video');
      return;
    }

    const w = containerRef.current?.offsetWidth || 430;
    const exitX = w * 0.56;

    const onUpdateAll = () => {
      drawRibbonAndPearls();
      syncKnotAssemblies();
    };

    const tl = gsap.timeline({
      onComplete: () => {
        setPhase(videoError ? 'hero' : 'video');
      },
    });

    tl.to(hintRef.current, { opacity: 0, duration: 0.25, ease: 'power2.out' }, 0);

    // 1. Pull down & tighten bow loops
    tl.to(
      phys.current,
      { leftKnotY: 42, rightKnotY: 42, strapDroop: 0.85, duration: 0.55, ease: 'power2.out', onUpdate: onUpdateAll },
      0
    )
      .to(leftLoopRef.current, { scaleX: 0.45, scaleY: 0.62, x: 18, rotation: -12, duration: 0.55, ease: 'power2.out' }, 0)
      .to(rightLoopRef.current, { scaleX: 0.45, scaleY: 0.62, x: -18, rotation: 12, duration: 0.55, ease: 'power2.out' }, 0)
      .to(unifiedKnotRef.current, { scaleX: 0.9, scaleY: 0.92, duration: 0.55, ease: 'power2.out' }, 0)

      // 2. Loops pull completely through knot
      .to(leftLoopRef.current, { scaleX: 0.04, scaleY: 0.25, x: 34, opacity: 0, duration: 0.42, ease: 'power2.in' }, 0.52)
      .to(rightLoopRef.current, { scaleX: 0.04, scaleY: 0.25, x: -34, opacity: 0, duration: 0.42, ease: 'power2.in' }, 0.52)
      .to(
        phys.current,
        { leftKnotY: 66, rightKnotY: 66, strapDroop: 0.55, duration: 0.45, ease: 'power2.inOut', onUpdate: onUpdateAll },
        0.52
      )
      .to(unifiedKnotRef.current, { opacity: 0, duration: 0.14 }, 0.98)
      .to([leftSplitKnotRef.current, rightSplitKnotRef.current], { opacity: 1, duration: 0.14 }, 0.96)

      // 3. Split-knot slide-off
      .to(
        phys.current,
        {
          leftKnotX: -exitX,
          rightKnotX: exitX,
          leftKnotY: 138,
          rightKnotY: 142,
          strapDroop: 0.25,
          duration: 0.95,
          ease: 'power2.inOut',
          onUpdate: onUpdateAll,
        },
        1.02
      )
      .to(leftSideGroupRef.current, { rotation: 18, duration: 0.95, ease: 'power2.inOut' }, 1.02)
      .to(rightSideGroupRef.current, { rotation: -18, duration: 0.95, ease: 'power2.inOut' }, 1.02)
      .to(charmWrapRef.current, { rotation: 14, duration: 0.95, ease: 'power2.inOut' }, 1.02)
      .to(
        phys.current,
        { ribbonOpacity: 0, pearlOpacity: 0, duration: 0.28, onUpdate: drawRibbonAndPearls },
        1.78
      )

      // 4. Typography dissolves, warm sunlit golden light blooms right down the seam, silk curtains glide apart
      .to([headerRef.current, namesTopRef.current, footerCardRef.current], { opacity: 0, duration: 0.52, ease: 'power2.out' }, 1.65)
      .to(seamGlowRef.current, { opacity: 1, scaleX: 1.4, duration: 0.65, ease: 'power2.out' }, 1.98)
      .to(leftPanelRef.current, { xPercent: -104, duration: 1.45, ease: 'power3.inOut' }, 2.08)
      .to(rightPanelRef.current, { xPercent: 104, duration: 1.45, ease: 'power3.inOut' }, 2.08)
      .to(seamGlowRef.current, { opacity: 0, duration: 0.85, ease: 'power2.inOut' }, 2.85)
      // Start the wedding song ~2.75s after ribbon pull, right as the gate opens and the video reveals
      .call(
        () => {
          window.dispatchEvent(new Event('wedding:start-music'));
        },
        [],
        2.75
      )

      // 5. Realistic sheer frosted silk veil softly dissolves away with subtle airy zoom (NO childish upward SVG curtain!)
      .to(
        silkVeilRef.current,
        {
          opacity: 0,
          scale: 1.08,
          duration: 1.25,
          ease: 'power2.inOut',
        },
        2.95
      );
  }, [drawRibbonAndPearls, syncKnotAssemblies, videoError]);

  const handlePointerDown = (e) => {
    if (isAnimatingCurtain.current) return;
    dragStartY.current = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (dragStartY.current === null || isAnimatingCurtain.current) return;
    const dy = Math.max(0, e.clientY - dragStartY.current);
    const ht = Math.min(1, dy / 110);
    phys.current.leftKnotY = ht * 28;
    phys.current.rightKnotY = ht * 28;
    phys.current.strapDroop = ht * 0.55;
    drawRibbonAndPearls();
    syncKnotAssemblies();
    if (ht >= 0.45) {
      dragStartY.current = null;
      runUntieTimeline();
    }
  };

  const handlePointerUp = (e) => {
    if (dragStartY.current === null || isAnimatingCurtain.current) return;
    const dy = Math.max(0, e.clientY - dragStartY.current);
    dragStartY.current = null;
    if (dy >= 20 || dy < 8) {
      runUntieTimeline();
    } else {
      gsap.to(phys.current, {
        leftKnotY: 0,
        rightKnotY: 0,
        strapDroop: 0,
        duration: 0.3,
        onUpdate: () => {
          drawRibbonAndPearls();
          syncKnotAssemblies();
        },
      });
    }
  };

  const handleVideoEnd = () => {
    setPhase('hero');
  };

  const handleReplay = () => {
    isAnimatingCurtain.current = false;
    setIsUntying(false);
    setVideoStarted(false);
    phys.current = {
      leftKnotX: 0,
      leftKnotY: 0,
      rightKnotX: 0,
      rightKnotY: 0,
      strapDroop: 0,
      ribbonOpacity: 1,
      pearlOpacity: 1,
    };
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
    setPhase('curtain');
  };

  // Lock scroll during Curtain and Opening Video; unlock as soon as Hero Image reveals
  useScrollLock(phase === 'curtain' || (phase === 'video' && !videoError));

  return (
    <section id="opening" className="w-full flex justify-center">
      <div
        ref={containerRef}
        className="relative w-full min-h-[100svh] sm:min-h-[780px] overflow-hidden bg-[#1C120D]"
      >
        {/* --- UNDERLYING OPENING VIDEO (opening-gate.mp4) --- */}
        {(phase === 'video' || videoStarted) && !videoError && (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={mediaConfig.openingGate.poster}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={handleVideoEnd}
            onError={() => setVideoError(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              phase === 'hero' ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          />
        )}

        {/* Video Skip control cleanly at top-right (video audio is permanently muted so only the song plays) */}
        {phase === 'video' && !videoError && (
          <div className="absolute top-5 right-5 z-40">
            <button
              type="button"
              onClick={() => setPhase('hero')}
              className="px-4 py-1.5 rounded-full bg-[#FAF0DE]/85 backdrop-blur-md border border-[#B68938]/55 text-[#4B3619] font-serif italic text-xs shadow-sm hover:bg-[#FAF0DE] transition-colors"
            >
              Skip Video
            </button>
          </div>
        )}

        {/* --- STAGE 1: PATRIKA IVORY-BLUSH SILK CURTAIN + SPLIT-KNOT BOW + REALISTIC SHEER SILK VEIL --- */}
        <AnimatePresence>
          {phase === 'curtain' && (
            <motion.div
              key="opening-curtain-phase"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              role="dialog"
              aria-label="Wedding Invitation Opening Curtain"
              className="absolute inset-0 z-30 overflow-hidden select-none"
            >
              {/* ULTRA-REALISTIC SHEER FROSTED ORGANZA VEIL (soft drapery folds + gossamer blur + sunlit dissolve, NO cheap SVG scallops!) */}
              <div
                ref={silkVeilRef}
                className="pointer-events-none absolute inset-0 z-10 origin-center"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(246,236,222,0.52) 0%, rgba(255,250,242,0.28) 12%, rgba(238,224,206,0.48) 25%, rgba(255,251,245,0.26) 40%, rgba(236,222,204,0.46) 54%, rgba(255,251,245,0.26) 68%, rgba(240,226,208,0.48) 82%, rgba(255,250,242,0.28) 92%, rgba(246,236,222,0.52) 100%)',
                  backdropFilter: 'blur(9px) saturate(1.06)',
                  WebkitBackdropFilter: 'blur(9px) saturate(1.06)',
                }}
              >
                {/* Soft sunlit radial vignette across the gossamer veil */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 42%, rgba(255,250,238,0.34) 0%, rgba(244,230,210,0.18) 58%, rgba(168,136,96,0.12) 100%)',
                  }}
                />
              </div>

              {/* Warm Golden Sunlit Bloom Down the Center Seam as Curtains Part */}
              <div
                ref={seamGlowRef}
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-24 z-15 opacity-0"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255,246,220,0.72) 50%, transparent 100%)',
                  filter: 'blur(12px)',
                }}
                aria-hidden="true"
              />

              {/* LEFT EMBROIDERED IVORY-BLUSH SILK PANEL (seamless closed edge, zero center partition line) */}
              <div
                ref={leftPanelRef}
                className="absolute inset-y-0 left-0 w-[calc(50%+1px)] z-20 overflow-hidden"
                aria-hidden="true"
              >
                <img
                  src={mediaConfig.openingGate.curtainBackground}
                  alt=""
                  draggable={false}
                  className="absolute inset-y-0 left-0 w-[200%] max-w-none h-full object-cover object-center"
                />
                <div className="absolute top-3 bottom-3 left-3 right-0 border-y border-l border-[#B68938]/45 rounded-l-lg pointer-events-none" />
              </div>

              {/* RIGHT EMBROIDERED IVORY-BLUSH SILK PANEL (seamless closed edge, zero center partition line) */}
              <div
                ref={rightPanelRef}
                className="absolute inset-y-0 right-0 w-[calc(50%+1px)] z-20 overflow-hidden"
                aria-hidden="true"
              >
                <img
                  src={mediaConfig.openingGate.curtainBackground}
                  alt=""
                  draggable={false}
                  className="absolute inset-y-0 -left-full w-[200%] max-w-none h-full object-cover object-center"
                />
                <div className="absolute top-3 bottom-3 right-3 left-0 border-y border-r border-[#B68938]/45 rounded-r-lg pointer-events-none" />
              </div>

              {/* CANVAS: SLANTED DUSTY-ROSE SATIN STRAPS + DOUBLE DRAPED PEARL STRANDS */}
              <canvas
                ref={bandCanvasRef}
                className="pointer-events-none absolute inset-0 w-full h-full z-30"
                aria-hidden="true"
              />

              {/* TOP HEADER */}
              <div
                ref={headerRef}
                className="pointer-events-none relative z-[45] text-center px-6 pt-7 sm:pt-9 space-y-0.5"
              >
                <GaneshIcon className="w-9 h-10 mx-auto" />
                <p className="font-hindi text-[12px] font-medium text-[#5C4428] tracking-[0.18em]">
                  शुभ विवाह
                </p>
                <PatrikaDivider className="w-32 h-3 mx-auto text-[#A67C37]" />
                <p className="font-cinzel text-[9px] tracking-[0.26em] uppercase text-[#6E5332] pt-0.5">
                  Together With Our Families
                </p>
              </div>

              {/* COUPLE NAMES — Cleanly positioned above the bow with zero overlap */}
              <div
                ref={namesTopRef}
                className="pointer-events-none relative z-[48] text-center px-4 pt-2"
              >
                <h1 className="font-script text-[52px] sm:text-[58px] text-[#2E241C] leading-[1.02] drop-shadow-[0_1px_2px_rgba(255,250,240,0.9)]">
                  Charu
                </h1>
                <div className="flex items-center justify-center gap-3 my-0.5">
                  <span className="h-px w-10 bg-[#A67C37]/45" />
                  <span className="font-serif italic text-[22px] text-[#8E6425] leading-none">&amp;</span>
                  <span className="h-px w-10 bg-[#A67C37]/45" />
                </div>
                <p className="font-script text-[52px] sm:text-[58px] text-[#2E241C] leading-[1.08] drop-shadow-[0_1px_6px_rgba(255,246,238,0.9)]">
                  Dishank Ji
                </p>
              </div>

              {/* SPLIT-KNOT DUSTY-ROSE SATIN BOW ASSEMBLY (lowered to 56% for clean separation from Dishank Ji) */}
              <div className="pointer-events-none absolute inset-0 z-40">
                <div
                  ref={leftLoopRef}
                  className="absolute left-1/2 top-[56%] -translate-y-1/2 origin-right drop-shadow-[0_12px_18px_rgba(88,46,48,0.3)]"
                  style={{ marginLeft: '-156px', width: '140px' }}
                >
                  <img src={mediaConfig.openingGate.ribbonLoopLeft} alt="" draggable={false} className="w-full h-auto rotate-[5deg]" aria-hidden="true" />
                </div>

                <div
                  ref={rightLoopRef}
                  className="absolute left-1/2 top-[56%] -translate-y-1/2 origin-left drop-shadow-[0_12px_18px_rgba(88,46,48,0.3)]"
                  style={{ marginLeft: '16px', width: '140px' }}
                >
                  <img src={mediaConfig.openingGate.ribbonLoopLeft} alt="" draggable={false} className="w-full h-auto -scale-x-100 -rotate-[5deg]" aria-hidden="true" />
                </div>

                <div ref={leftSideGroupRef} className="absolute left-1/2 top-[56%] origin-top" style={{ width: 0, height: 0 }}>
                  <div
                    className="absolute drop-shadow-[0_12px_16px_rgba(88,46,48,0.28)]"
                    style={{ left: '-66px', top: '6px', width: '70px', transform: 'rotate(-16deg)', transformOrigin: 'top right' }}
                  >
                    <img src={mediaConfig.openingGate.ribbonTail} alt="" draggable={false} className="w-full h-auto" aria-hidden="true" />
                  </div>
                  <div
                    ref={leftSplitKnotRef}
                    className="absolute opacity-0 drop-shadow-[0_8px_12px_rgba(88,46,48,0.34)]"
                    style={{ left: '-26px', top: '-28px', width: '42px' }}
                  >
                    <img src={mediaConfig.openingGate.ribbonKnot} alt="" draggable={false} className="w-full h-auto" aria-hidden="true" />
                  </div>
                </div>

                <div ref={rightSideGroupRef} className="absolute left-1/2 top-[56%] origin-top" style={{ width: 0, height: 0 }}>
                  <div
                    className="absolute drop-shadow-[0_12px_16px_rgba(88,46,48,0.28)]"
                    style={{ left: '-4px', top: '6px', width: '70px', transform: 'rotate(16deg)', transformOrigin: 'top left' }}
                  >
                    <img src={mediaConfig.openingGate.ribbonTail} alt="" draggable={false} className="w-full h-auto -scale-x-100" aria-hidden="true" />
                  </div>

                  <div
                    ref={charmWrapRef}
                    data-allow-touch="true"
                    className="pointer-events-auto absolute z-10 origin-top"
                    style={{ left: '-27px', top: '12px', width: '54px' }}
                  >
                    <button
                      type="button"
                      data-allow-touch="true"
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerCancel={handlePointerUp}
                      disabled={isUntying}
                      aria-label="Pull the pearls downward or tap to untie the ribbon and open the wedding invitation"
                      className="w-full cursor-grab active:cursor-grabbing touch-none focus:outline-none"
                    >
                      <motion.img
                        src={mediaConfig.openingGate.ribbonCharm}
                        alt="Antique gold and pearl chandelier charm"
                        draggable={false}
                        animate={isUntying || prefersReducedMotion() ? {} : { rotate: [-2.4, 2.4, -2.4], y: [0, 2, 0] }}
                        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-full h-auto origin-top drop-shadow-[0_8px_16px_rgba(84,48,38,0.34)]"
                      />
                    </button>
                  </div>

                  <div
                    ref={rightSplitKnotRef}
                    className="absolute z-20 opacity-0 drop-shadow-[0_8px_12px_rgba(88,46,48,0.34)]"
                    style={{ left: '-16px', top: '-28px', width: '42px' }}
                  >
                    <img src={mediaConfig.openingGate.ribbonKnot} alt="" draggable={false} className="w-full h-auto" aria-hidden="true" />
                  </div>
                </div>

                <div
                  ref={unifiedKnotRef}
                  className="pointer-events-none absolute left-1/2 top-[56%] z-30 drop-shadow-[0_10px_16px_rgba(88,46,48,0.38)]"
                  style={{ marginLeft: '-28px', marginTop: '-32px', width: '56px' }}
                >
                  <img src={mediaConfig.openingGate.ribbonKnot} alt="" draggable={false} className="w-full h-auto" aria-hidden="true" />
                </div>

                <div
                  ref={hintRef}
                  className="pointer-events-none absolute left-1/2 bottom-[112px] -translate-x-1/2 z-30 text-center"
                >
                  <motion.p
                    animate={isUntying || prefersReducedMotion() ? { opacity: 0 } : { opacity: [0.5, 0.98, 0.5] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="font-serif italic text-[18px] tracking-[0.04em] text-[#5C4428] whitespace-nowrap"
                  >
                    Pull the pearls
                  </motion.p>
                </div>
              </div>

              {/* Frosted Cream Bottom Date Card */}
              <div ref={footerCardRef} className="pointer-events-auto absolute inset-x-5 bottom-8 z-[45]">
                <button
                  type="button"
                  onClick={runUntieTimeline}
                  className="w-full rounded-2xl bg-[#FFFDF8]/92 backdrop-blur-md border border-[#B68938]/35 px-4 py-3.5 text-center shadow-[0_8px_24px_rgba(92,64,24,0.1)] focus:outline-none hover:bg-[#FFFDF8] transition-colors"
                >
                  <p className="font-cinzel text-[12px] tracking-[0.22em] text-[#3B2A1A] font-semibold uppercase">
                    2 February 2027 • Takhatgarh
                  </p>
                  <p className="font-serif italic text-[13px] text-[#6E5332] mt-0.5">
                    Drag gently downward or tap to unveil
                  </p>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- STAGE 3: POST-VIDEO PATRIKA ARCH HERO IMAGE (shown right after opening-gate.mp4 completes!) --- */}
        {phase === 'hero' && (
          <motion.div
            key="opening-hero-phase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="relative z-20 w-full min-h-[100svh] sm:min-h-[780px] flex flex-col justify-between overflow-hidden bg-[#FAF5EC]"
          >
            <motion.img
              src={mediaConfig.openingGate.heroBackground}
              alt="Charu and Dishank Ji Royal Rajasthani Patrika Palace"
              initial={{ scale: 1.06 }}
              animate={{ scale: 1 }}
              transition={{ duration: 6, ease: 'easeOut' }}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(253,248,238,0.82)_0%,rgba(253,248,238,0.44)_44%,transparent_78%)]" />

            <GoldenBokeh />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15 }}
              className="relative z-20 pt-10 px-6 text-center space-y-1.5"
            >
              <GaneshIcon className="w-11 h-12 mx-auto" />
              <p className="font-hindi text-[13px] font-semibold text-[#5C4018] tracking-wide">
                ॥ श्री गणेशाय नमः ॥
              </p>
              <p className="font-hindi text-[11px] font-medium text-[#7A5621]">
                ॥ श्री शांतिनाथाय नमः ॥ &nbsp;|&nbsp; ॥ श्री आदिनाथाय नमः ॥
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 my-auto px-6 text-center"
            >
              <PatrikaDivider className="w-40 h-3.5 mx-auto text-[#A67C37] mb-2" />
              <p className="font-cinzel text-[10.5px] tracking-[0.26em] uppercase text-[#6E5332] font-semibold">
                The Wedding Celebration Of
              </p>

              <h1 className="font-script text-[66px] sm:text-[74px] text-[#2E241C] leading-[1.06] mt-2 drop-shadow-[0_1px_12px_rgba(255,248,236,0.9)]">
                <span className="block">Charu</span>
                <span className="block font-serif italic text-[28px] text-[#8E6425] my-1">&amp;</span>
                <span className="block">Dishank Ji</span>
              </h1>

              <PatrikaDivider className="w-40 h-3.5 mx-auto text-[#A67C37] my-4" />

              <div className="inline-block rounded-2xl bg-[#FFFDF8]/90 backdrop-blur-md border border-[#B68938]/40 px-7 py-3 shadow-[0_10px_28px_rgba(92,64,24,0.1)]">
                <p className="font-cinzel text-sm font-bold tracking-[0.22em] text-[#3B2A1A]">
                  2 FEB 2027
                </p>
                <p className="font-serif italic text-[13.5px] text-[#6E5332] mt-0.5">
                  Prakash Farm House • Takhatgarh
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="relative z-20 px-5 pb-6 flex items-center justify-between"
            >
              <div className="w-9 h-9" aria-hidden="true" />

              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#FFFDF8]/88 backdrop-blur-md border border-[#B68938]/45 text-[#3B2A1A] font-cinzel text-[10px] font-semibold tracking-[0.22em] uppercase shadow-sm hover:bg-[#FFFDF8] transition-colors"
              >
                <span>Scroll to Unfold</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8E6425] animate-bounce" />
              </button>

              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay opening"
                className="w-9 h-9 rounded-full bg-[#FFFDF8]/86 backdrop-blur-md border border-[#B68938]/45 text-[#5C4018] flex items-center justify-center shadow-sm hover:bg-[#FFFDF8] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
