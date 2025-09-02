import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { Menu, X } from 'lucide-react';

gsap.registerPlugin(SplitText);

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Workspace', to: '/workspace' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Settings', to: '/settings' },
  { label: 'Login', to: '/login' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navRefs = useRef([]);
  const mobileMenuRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false); // Close menu on route change
  }, [location]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      navRefs.current.forEach((ref, index) => {
        if (ref) {
          const split = new SplitText(ref, { type: 'chars' });
          gsap.from(split.chars, {
            y: 15,
            opacity: 0,
            stagger: 0.03,
            duration: 0.2,
            ease: 'power2.out',
            delay: index * 0.05,
          });
          return () => split.revert();
        }
      });
    }, navRefs.current);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (open && mobileMenuRef.current) {
      const split = new SplitText(mobileMenuRef.current.querySelectorAll('.nav-link'), { type: 'chars' });
      gsap.from(split.chars, {
        y: 20,
        opacity: 0,
        stagger: 0.03,
        duration: 0.2,
        ease: 'power2.out',
        rotation: 3,
      });
      gsap.from(overlayRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.out',
      });
      return () => split.revert();
    }
  }, [open]);

  const handleToggleMenu = () => {
    setOpen((prev) => !prev);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-gradient-to-r from-dark-grey to-black/90 backdrop-blur-md border-b-4 border-neon-pink shadow-brutal-lg-neon-blue'
          : 'bg-gradient-to-r from-dark-grey/50 to-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="text-4xl font-extrabold tracking-tight uppercase text-glow-neon-blue hover:text-neon-pink transition-transform duration-200 hover:scale-105"
          style={{ viewTransitionName: 'nav-logo' }}
          ref={(el) => (navRefs.current[0] = el)}
        >
          Reelify
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-8 text-light-grey text-lg font-bold">
          {navItems.map(({ label, to }, index) => (
            <li key={to}>
              <Link
                to={to}
                className="nav-link text-glow-neon-blue hover:text-neon-pink hover:scale-110 transition-all duration-200 clip-brutal-trapezoid px-2 py-1"
                style={{ viewTransitionName: `nav-item-${index}` }}
                ref={(el) => (navRefs.current[index + 1] = el)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile button */}
        <button
          onClick={handleToggleMenu}
          className="text-neon-blue md:hidden hover:text-neon-pink transition-transform duration-200 hover:scale-110 z-50"
        >
          {open ? <X size={32} className="text-glow-neon-pink" /> : <Menu size={32} />}
        </button>
      </nav>

      {/* Mobile full-screen nav with overlay */}
      {open && (
        <>
          <div
            ref={overlayRef}
            className="fixed top-0 left-0 w-full h-screen bg-black/70 backdrop-blur-sm z-30"
            onClick={handleToggleMenu}
          />
          <div
            ref={mobileMenuRef}
            className="fixed top-0 left-0 w-full h-screen bg-dark-grey text-light-grey z-40 flex flex-col justify-center items-center space-y-10 text-3xl font-bold"
            style={{ viewTransitionName: 'mobile-menu' }}
          >
            {navItems.map(({ label, to }, index) => (
              <Link
                key={to}
                to={to}
                className="nav-link text-glow-neon-blue hover:text-neon-pink hover:scale-110 transition-all duration-200 clip-brutal-trapezoid px-3 py-2"
                style={{ viewTransitionName: `mobile-nav-item-${index}` }}
                onClick={handleToggleMenu}
              >
                {label}
              </Link>
            ))}
          </div>
        </>
      )}
    </header>
  );
};

export default Navbar;