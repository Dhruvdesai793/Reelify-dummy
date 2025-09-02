import React, { useRef, useEffect } from 'react';
import NeobrutalistButton from '../components/common/NeobrutalistButton';
import Section1 from './landingcomp/Section1';
import Section0 from './landingcomp/Section0';
import Section2 from './landingcomp/Section2';

const LandingPage = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (pageRef.current) {
      pageRef.current.style.viewTransitionName = 'page-content';
    }
    return () => {
      if (pageRef.current) {
        pageRef.current.style.viewTransitionName = '';
      }
    };
  }, []);

  return (
    <div ref={pageRef}>
      <Section0 />
      <Section1 />
      <Section2 />
      <section
        className="flex flex-col justify-center items-center w-full min-h-screen text-center
          px-4 sm:px-6 py-8 sm:py-10 lg:py-20
          bg-gradient-to-br from-[#111] to-[#0D0D0D] border-b-4 border-neon-blue
          section-base"
      >
        <h1
          className="font-heading font-black text-neon-blue
            text-4xl sm:text-5xl lg:text-6xl xl:text-7xl
            uppercase tracking-[-0.05em] leading-tight
            mb-5 animate-fade-in-slide-up text-glow-neon-blue"
        >
          YOUR VISION. AMPLIFIED. BRUTALLY.
        </h1>
        <p
          className="font-body font-normal text-light-grey text-base sm:text-lg md:text-xl lg:text-2xl
            max-w-3xl mb-10 animate-fade-in-slide-up"
          style={{ animationDelay: '0.2s' }}
        >
          Revolutionize your online presence with robust, scalable solutions. We build digital experiences that cut through the noise.
        </p>
        <NeobrutalistButton
          text="GET STARTED NOW >>"
          onClick={() => console.log('Get Started Clicked')}
          className="animate-fade-in-slide-up shadow-brutal-lg-neon-pink hover:scale-105 transition-transform duration-300"
          style={{ animationDelay: '0.4s' }}
        />
      </section>
    </div>
  );
};

export default LandingPage;