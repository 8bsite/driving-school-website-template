'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The photo reel: loops once the page is live and pauses while it is off screen. */
export default function PassedReel({ children }: { children: ReactNode }) {
  const reel = useRef<HTMLDivElement>(null);
  const [looping, setLooping] = useState(false);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    setLooping(true);
    const el = reel.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setOffscreen(!entry.isIntersecting); });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const className = ['passed__reel', looping && 'is-looping', offscreen && 'is-offscreen'].filter(Boolean).join(' ');
  return <div className={className} ref={reel}>{children}</div>;
}
