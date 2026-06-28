'use client';

/**
 * VideoScrubber — Apple-style scroll-driven frame animation
 *
 * HOW TO ADD YOUR VIDEO FRAMES:
 * 1. Extract frames from your video using FFmpeg:
 *    ffmpeg -i laundry_video.mp4 -r 24 public/frames/frame_%04d.png
 *
 * 2. This produces: frame_0001.png, frame_0002.png ... frame_XXXX.png
 *    (Or use the existing scene00001.png naming convention)
 *
 * 3. Update the props in page.tsx:
 *    - totalFrames: your total frame count (e.g., 240 for 10s @ 24fps)
 *    - frameBasePath: "/frames/scene" (or "/frames/frame_")
 *    - framePadding: 5 for scene00001, 4 for frame_0001
 *
 * The component reads totalFrames as a prop — just update it to match your frame count.
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

interface VideoScrubberProps {
  totalFrames: number;
  frameBasePath: string;
  frameExtension: string;
  framePadding: number;
  scrollHeight: string;
}

// Label checkpoints as [progress 0-1, label]
const STEP_LABELS: [number, string][] = [
  [0.0, 'Pickup'],
  [0.125, 'Transportation'],
  [0.25, 'Sorting'],
  [0.375, 'Washing'],
  [0.5, 'Drying'],
  [0.625, 'Folding'],
  [0.75, 'Packing'],
  [0.875, 'Delivery'],
];

function padNumber(n: number, digits: number): string {
  return String(n).padStart(digits, '0');
}

export default function VideoScrubber({
  totalFrames,
  frameBasePath,
  frameExtension,
  framePadding,
  scrollHeight,
}: VideoScrubberProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  // Progressive loading: playable as soon as first ~15% of frames are ready
  const [isPlayable, setIsPlayable] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeLabel, setActiveLabel] = useState('Pickup');
  const [showLabel, setShowLabel] = useState(false);
  // Threshold to start playing before all frames are loaded
  const PLAYABLE_THRESHOLD = 0.15;

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img = framesRef.current[index];
    if (!canvas || !img || !img.complete) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // Object-fit: cover logic
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const ox = (cw - sw) / 2;
    const oy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, ox, oy, sw, sh);
  }, []);

  // Progressive preload: start playing after PLAYABLE_THRESHOLD, finish loading rest
  useEffect(() => {
    if (isMobile) return;

    const imgs: HTMLImageElement[] = new Array(totalFrames);
    let loaded = 0;
    let playableTriggered = false;

    const onLoad = (index: number) => {
      loaded++;
      const progress = Math.round((loaded / totalFrames) * 100);
      setLoadProgress(progress);

      // Allow scrubbing as soon as PLAYABLE_THRESHOLD frames are ready
      if (!playableTriggered && loaded >= Math.ceil(totalFrames * PLAYABLE_THRESHOLD)) {
        playableTriggered = true;
        setIsPlayable(true);
        drawFrame(0);
      }

      if (loaded === totalFrames) {
        setIsLoaded(true);
      }
    };

    framesRef.current = imgs;

    for (let i = 0; i < totalFrames; i++) {
      const img = new window.Image();
      // Boost fetch priority for first 30 frames so they load first
      if (i < 30) {
        img.fetchPriority = 'high';
      }
      img.src = `${frameBasePath}${padNumber(i + 1, framePadding)}${frameExtension}`;
      img.onload = () => onLoad(i);
      img.onerror = () => onLoad(i); // Count errors too so we don't hang
      imgs[i] = img;
    }
  }, [isMobile, totalFrames, frameBasePath, framePadding, frameExtension, drawFrame, PLAYABLE_THRESHOLD]);

  // Canvas resize
  useEffect(() => {
    if (isMobile) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (isLoaded) drawFrame(currentFrameRef.current);
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [isMobile, isLoaded, drawFrame]);

  // GSAP ScrollTrigger — activates as soon as frames are playable (not fully loaded)
  useEffect(() => {
    if (isMobile || !isPlayable) return;

    const container = containerRef.current;
    if (!container) return;

    let lastFrame = -1;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const frameIndex = Math.min(
          Math.floor(progress * (totalFrames - 1)),
          totalFrames - 1
        );

        if (frameIndex !== lastFrame) {
          lastFrame = frameIndex;
          currentFrameRef.current = frameIndex;
          drawFrame(frameIndex);
        }

        // Update active label
        let newLabel = STEP_LABELS[0][1];
        for (const [threshold, label] of STEP_LABELS) {
          if (progress >= threshold) newLabel = label;
        }
        setActiveLabel(newLabel as string);
        setShowLabel(progress > 0.02);
      },
    });

    return () => trigger.kill();
  }, [isMobile, isLoaded, totalFrames, drawFrame]);

  // Mobile fallback
  if (isMobile) {
    return (
      <div
        id="video-scrubber"
        className="relative w-full overflow-hidden"
        style={{ height: '70vh' }}
      >
        <Image
          src={`${frameBasePath}${padNumber(Math.floor(totalFrames / 2), framePadding)}${frameExtension}`}
          alt="Laundry service preview"
          fill
          className="object-cover"
          priority
        />
        <div
          className="absolute inset-0 flex flex-col items-center justify-end pb-12"
          style={{
            background:
              'linear-gradient(to bottom, rgba(13,27,42,0.2) 0%, rgba(13,27,42,0.85) 70%)',
          }}
        >
          <p
            className="text-off-white/60 text-sm tracking-widest uppercase mb-3"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            ↑ Swipe to explore
          </p>
          <p
            className="text-2xl font-bold gradient-text"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            8-Step Perfection
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      id="video-scrubber"
      ref={containerRef}
      className="relative"
      style={{ height: scrollHeight }}
    >
      {/* Sticky canvas viewport */}
      <div
        ref={stickyRef}
        className="sticky top-0 w-full overflow-hidden"
        style={{ height: '100vh' }}
      >
        {/* Loading bar — only shown until playable threshold is reached */}
        <AnimatePresence>
          {!isPlayable && (
            <motion.div
              key="loader"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center"
              style={{ background: '#0D1B2A' }}
            >
              <p
                className="gradient-text text-xl font-bold mb-6"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Loading Experience...
              </p>
              <div
                className="w-64 h-1.5 rounded-full overflow-hidden"
                style={{ background: 'rgba(79,172,254,0.15)' }}
              >
                <motion.div
                  className="h-full rounded-full gradient-bg"
                  initial={{ width: '0%' }}
                  animate={{ width: `${Math.min(loadProgress / (PLAYABLE_THRESHOLD * 100) * 100, 100)}%` }}
                  transition={{ duration: 0.2, ease: 'linear' }}
                />
              </div>
              <p
                className="text-off-white/40 text-sm mt-3"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {Math.min(Math.round(loadProgress / PLAYABLE_THRESHOLD), 100)}%
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ display: isPlayable ? 'block' : 'none' }}
        />

        {/* Bottom fade overlay */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, #0D1B2A 100%)',
          }}
          aria-hidden="true"
        />

        {/* Top fade overlay */}
        <div
          className="absolute top-0 left-0 right-0 h-24 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to top, transparent 0%, rgba(13,27,42,0.4) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Step label overlay */}
        <AnimatePresence mode="wait">
          {isPlayable && showLabel && (
            <motion.div
              key={activeLabel}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 text-center"
            >
              <div
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full"
                style={{
                  background: 'rgba(13,27,42,0.75)',
                  border: '1px solid rgba(79,172,254,0.3)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <div
                  className="w-2 h-2 rounded-full gradient-bg"
                  style={{ boxShadow: '0 0 8px rgba(79,172,254,0.8)' }}
                />
                <span
                  className="text-sm md:text-base font-semibold gradient-text"
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {activeLabel}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step labels legend — top right */}
        {isPlayable && (
          <div className="absolute top-24 right-8 z-20 hidden lg:flex flex-col gap-2">
            {STEP_LABELS.map(([, label]) => (
              <div
                key={label as string}
                className="flex items-center gap-2 transition-all duration-300"
                style={{
                  opacity: activeLabel === label ? 1 : 0.25,
                }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background:
                      activeLabel === label
                        ? 'linear-gradient(135deg,#4FACFE,#00F2FE)'
                        : 'rgba(79,172,254,0.4)',
                  }}
                />
                <span
                  className="text-xs font-medium"
                  style={{
                    color: activeLabel === label ? '#4FACFE' : 'rgba(248,250,251,0.4)',
                    fontFamily: 'var(--font-inter)',
                  }}
                >
                  {label as string}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Scroll hint when loaded */}
        <AnimatePresence>
          {isPlayable && !showLabel && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 text-center"
            >
              <p
                className="text-xs tracking-widest uppercase text-off-white/30 animate-bounce"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Scroll to watch
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
