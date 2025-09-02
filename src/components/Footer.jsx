import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

const Footer = () => {
  const footerRef = useRef(null);
  const linkRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate footer links
      linkRefs.current.forEach((ref, index) => {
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

      // Hover animations
      linkRefs.current.forEach((ref) => {
        if (ref) {
          const split = new SplitText(ref, { type: 'chars' });
          const handleMouseEnter = () => {
            gsap.to(split.chars, {
              y: -5,
              opacity: 0.7,
              stagger: 0.02,
              duration: 0.15,
              ease: 'power1.out',
            });
          };
          const handleMouseLeave = () => {
            gsap.to(split.chars, {
              y: 0,
              opacity: 1,
              stagger: 0.02,
              duration: 0.15,
              ease: 'power1.out',
            });
          };
          ref.addEventListener('mouseenter', handleMouseEnter);
          ref.addEventListener('mouseleave', handleMouseLeave);
          return () => {
            ref.removeEventListener('mouseenter', handleMouseEnter);
            ref.removeEventListener('mouseleave', handleMouseLeave);
            split.revert();
          };
        }
      });
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-gradient-to-r from-dark-grey to-black/90 text-light-grey py-12 px-4 sm:px-6 border-t-4 border-neon-blue shadow-brutal-lg-neon-pink"
      style={{ viewTransitionName: 'footer' }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-2xl font-bold text-glow-neon-blue mb-4 animate-fade-in-slide-up">Reelify</h3>
          <p className="text-sm text-concrete-grey animate-fade-in-slide-up" style={{ animationDelay: '0.2s' }}>
            Amplify your vision with brutalist flair.
          </p>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-xl font-bold text-glow-neon-pink mb-4 animate-fade-in-slide-up">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {[
              { label: 'Home', to: '/' },
              { label: 'Dashboard', to: '/dashboard' },
              { label: 'Workspace', to: '/workspace' },
              { label: 'Pricing', to: '/pricing' },
            ].map(({ label, to }, index) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-glow-neon-blue hover:text-neon-pink hover:scale-105 transition-all duration-200 clip-brutal-trapezoid px-2"
                  ref={(el) => (linkRefs.current[index] = el)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-xl font-bold text-glow-neon-pink mb-4 animate-fade-in-slide-up">Connect</h3>
          <ul className="space-y-2 text-sm">
            {[
              { label: 'Twitter', to: '#' },
              { label: 'Instagram', to: '#' },
              { label: 'Email', to: 'mailto:support@reelify.com' },
            ].map(({ label, to }, index) => (
              <li key={label}>
                <a
                  href={to}
                  className="text-glow-neon-blue hover:text-neon-pink hover:scale-105 transition-all duration-200 clip-brutal-trapezoid px-2"
                  ref={(el) => (linkRefs.current[index + 4] = el)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-8 text-center text-sm text-concrete-grey animate-fade-in-slide-up" style={{ animationDelay: '0.4s' }}>
        &copy; 2025 Reelify. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;