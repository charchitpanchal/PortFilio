import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface RippleItem {
  id: number;
  x: number;
  y: number;
}

function isFinePointerDevice(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(pointer: coarse)').matches;
}

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState<boolean>(() => isFinePointerDevice());
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const rippleIdRef = useRef(0);
  const isHoveringRef = useRef(false);

  const rawDotX = useMotionValue(-100);
  const rawDotY = useMotionValue(-100);
  const rawRingX = useMotionValue(-100);
  const rawRingY = useMotionValue(-100);

  const dotX = useSpring(rawDotX, { stiffness: 900, damping: 45, mass: 0.2 });
  const dotY = useSpring(rawDotY, { stiffness: 900, damping: 45, mass: 0.2 });
  const ringX = useSpring(rawRingX, { stiffness: 260, damping: 26, mass: 0.45 });
  const ringY = useSpring(rawRingY, { stiffness: 260, damping: 26, mass: 0.45 });

  const dotScale = useSpring(1, { stiffness: 500, damping: 30 });
  const ringScale = useSpring(1, { stiffness: 350, damping: 26 });
  const opacity = useSpring(0, { stiffness: 300, damping: 30 });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const fineQuery = window.matchMedia('(pointer: fine)');
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const updatePointerType = () => setEnabled(fineQuery.matches && !coarseQuery.matches);

    updatePointerType();
    fineQuery.addEventListener('change', updatePointerType);
    coarseQuery.addEventListener('change', updatePointerType);
    return () => {
      fineQuery.removeEventListener('change', updatePointerType);
      coarseQuery.removeEventListener('change', updatePointerType);
    };
  }, []);

  const active = enabled && !reducedMotion;

  useEffect(() => {
    if (!active) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const isTextInput = Boolean(target?.closest('input, textarea, select, [contenteditable="true"]'));

      if (isTextInput) {
        opacity.set(0);
        return;
      }

      opacity.set(1);

      const magneticEl = target?.closest<HTMLElement>('[data-cursor-magnetic="true"]');
      const interactiveEl = target?.closest<HTMLElement>(
        'a, button, [role="button"], [data-interactive-card="true"]'
      );

      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const pullX = (centerX - event.clientX) * 0.28;
        const pullY = (centerY - event.clientY) * 0.28;

        rawDotX.set(event.clientX + pullX * 0.5);
        rawDotY.set(event.clientY + pullY * 0.5);
        rawRingX.set(event.clientX + pullX);
        rawRingY.set(event.clientY + pullY);
      } else {
        rawDotX.set(event.clientX);
        rawDotY.set(event.clientY);
        rawRingX.set(event.clientX);
        rawRingY.set(event.clientY);
      }

      const hovering = Boolean(interactiveEl);
      if (hovering !== isHoveringRef.current) {
        isHoveringRef.current = hovering;
        ringScale.set(hovering ? 1.55 : 1);
      }
    };

    const handleMouseDown = (event: MouseEvent) => {
      dotScale.set(0.72);
      ringScale.set(0.82);

      const nextId = ++rippleIdRef.current;
      setRipples((prev) => [...prev.slice(-3), { id: nextId, x: event.clientX, y: event.clientY }]);
    };

    const handleMouseUp = () => {
      dotScale.set(1);
      ringScale.set(isHoveringRef.current ? 1.55 : 1);
    };

    const handleMouseLeave = () => {
      opacity.set(0);
    };

    const handleMouseEnter = () => {
      opacity.set(1);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('blur', handleMouseLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('blur', handleMouseLeave);
    };
  }, [active, dotScale, opacity, rawDotX, rawDotY, rawRingX, rawRingY, ringScale]);

  if (!active) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      data-testid="custom-cursor"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Trailing purple outer ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          scale: ringScale,
          opacity,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="absolute top-0 left-0 h-8 w-8 rounded-full border-[1.5px] border-violet-600/80 bg-violet-500/5"
      />

      {/* Responsive blue inner dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          scale: dotScale,
          opacity,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="absolute top-0 left-0 h-2.5 w-2.5 rounded-full bg-blue-600 shadow-sm shadow-blue-600/30"
      />

      {/* Click ripples */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          style={{ left: ripple.x, top: ripple.y }}
          onAnimationEnd={() =>
            setRipples((prev) => prev.filter((item) => item.id !== ripple.id))
          }
          className="cursor-ripple absolute h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-500/70"
        />
      ))}
    </div>
  );
}
