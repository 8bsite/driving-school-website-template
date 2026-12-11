'use client';

import { useEffect, useRef, useState } from 'react';

const TILES = [
  { href: '#included', num: '01', label: 'Lessons' },
  { href: '#fleet', num: '02', label: 'Cars' },
  { href: '#instructors', num: '03', label: 'Instructors' },
  { href: '#prices', num: '04', label: 'Prices' }
];

/** The phone menu sheet and the bar that tucks away on scroll down. */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  // 'released' keeps an empty class attribute, as classList.remove leaves it in the original.
  const [tuck, setTuck] = useState<'never' | 'tucked' | 'released'>('never');
  const setTucked = (value: boolean) => setTuck(previous => (value ? 'tucked' : previous === 'never' ? 'never' : 'released'));
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const openSheet = () => {
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const close = (restore = true) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (restore) menuButton.current?.focus();
  };

  // Move focus into the sheet once it is shown.
  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (!delta) return;
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (y < 80) setTucked(false);
      else if (travel > 24) setTucked(true);
      else if (travel < -48) setTucked(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="navigation" data-8b-section="navigation" className={tuck === 'tucked' ? 'is-tucked' : tuck === 'released' ? '' : undefined}>
      <a className="nav__logo" href="#opening" aria-label="merge. driving school, back to the top">
        {" "}
        <span className="nav__word">merge.</span>
        {" "}
        <span className="nav__sub">Driving school, Manchester</span>
        {" "}
      </a>
      {" "}
      <nav aria-label="Main">
        <ul className="nav__tiles">
          {TILES.map(tile => (
            <li key={tile.href}>
              <a className="nav__tile m-text-5" href={tile.href}>
                <span className="nav__tile-top">
                  <span>{tile.num}</span>
                  <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 12 12 4M5.5 4H12v6.5" />
                  </svg>
                </span>
                <span className="nav__tile-label">{tile.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {" "}
      <a className="nav__book m-btn-3" href="#contact">
        <span className="m-btn__label">Book a lesson</span>
      </a>
      {" "}
      <a data-8b-placeholder="phone" className="nav__phone m-link" href="tel:+441610000000">0161 000 0000</a>
      {" "}
      <button className="nav__menu m-icon-btn" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open menu" ref={menuButton} onClick={openSheet}>
        <svg className="m-icon-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 8h14M5 16h14" />
        </svg>
      </button>
      {" "}
      <div className="nav__sheet" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden={!open} onKeyDown={event => { if (event.key === 'Escape') close(); }}>
        <div className="nav__sheet-head">
          <span className="nav__word" aria-hidden="true">merge.</span>
          {" "}
          <button className="nav__close m-icon-btn" type="button" aria-label="Close menu" ref={closeButton} onClick={() => close()}>
            <svg className="m-icon-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <ul className="nav__sheet-tiles">
          {TILES.map(tile => (
            <li key={tile.href}>
              <a className="nav__tile m-text-5" href={tile.href} onClick={() => close(false)}>
                <span className="nav__tile-top">
                  <span>{tile.num}</span>
                  <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 12 12 4M5.5 4H12v6.5" />
                  </svg>
                </span>
                <span className="nav__tile-label">{tile.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="nav__sheet-foot">
          <a className="m-btn-3" href="#contact" onClick={() => close(false)}>
            <span className="m-btn__label">Book a lesson</span>
          </a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link m-text-5" href="tel:+441610000000" onClick={() => close(false)}>0161 000 0000</a>
        </div>
      </div>
    </header>
  );
}
