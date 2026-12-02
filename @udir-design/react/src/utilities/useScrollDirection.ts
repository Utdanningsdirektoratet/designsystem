import { useEffect, useRef, useState } from 'react';

type Dir = 'up' | 'down';

type ScrollDirection = {
  dir: Dir;
  isAtTop: boolean;
};

export function useScrollDirection(): ScrollDirection {
  const [dir, setDir] = useState<Dir>('up');
  const [isAtTop, setIsAtTop] = useState(true);
  // A ref, not a local, so it stays in sync with `dir` when the effect re-runs (StrictMode, HMR)
  const dirRef = useRef<Dir>('up');

  useEffect(() => {
    const START_AT = 64; // buffer near top (px)
    const HIDE_TOL = 8; // jitter tolerance (px)
    // Slow scrolling up, e.g. to re-read, keeps the Header hidden over sticky content
    const REVEAL_SPEED = 0.6; // (px/ms)
    const REVEAL_TOL = 48; // (px)
    const SPEED_WINDOW = 100; // (ms)
    const FRAME = 16; // (ms)

    // The furthest position reached in the current direction. Measuring from it, rather than from
    // the previous frame, adds up slow scrolling of a few pixels per frame.
    let anchorY = window.scrollY;
    let samples = [{ t: performance.now(), y: anchorY }];
    let frame: number | null = null;

    /** Upward scroll speed (px/ms) over the last `SPEED_WINDOW` ms. */
    const scrollSpeedUp = (now: number, y: number) => {
      const last = samples[samples.length - 1];
      // Ticks only run while scrolling, so after a pause the movement started at most a frame ago
      if (now - last.t > SPEED_WINDOW) {
        samples = [{ t: now - FRAME, y: last.y }];
      }
      samples.push({ t: now, y });
      samples = samples.filter((s) => now - s.t <= SPEED_WINDOW);
      return (samples[0].y - y) / Math.max(FRAME, now - samples[0].t);
    };

    const tick = () => {
      frame = null;
      const now = performance.now();
      const y = window.scrollY;
      const upSpeed = scrollSpeedUp(now, y);

      setIsAtTop(y <= 0);

      if (y <= START_AT) {
        anchorY = y;
        dirRef.current = 'up';
      } else if (dirRef.current === 'up') {
        anchorY = Math.min(anchorY, y);
        if (y - anchorY >= HIDE_TOL) {
          anchorY = y;
          dirRef.current = 'down';
        }
      } else {
        anchorY = Math.max(anchorY, y);
        if (anchorY - y >= REVEAL_TOL && upSpeed >= REVEAL_SPEED) {
          anchorY = y;
          dirRef.current = 'up';
        }
      }
      setDir(dirRef.current);
    };

    const onScroll = () => {
      frame ??= requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    tick();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame != null) cancelAnimationFrame(frame);
    };
  }, []);

  return { dir, isAtTop };
}
