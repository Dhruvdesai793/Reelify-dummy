import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Section2 = () => {
  const sectionRef = useRef(null); // Main container for the entire Section2
  const titleRef = useRef(null); // Ref for the main title in the first panel
  const introTextRef = useRef(null); // Ref for the intro text in the first panel
  const boxRefs = useRef([]); // Refs for the animated feature boxes
  boxRefs.current = []; // Ensure it's an empty array on each render

  const addToBoxRefs = (el) => {
    if (el && !boxRefs.current.includes(el)) {
      boxRefs.current.push(el);
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animation for the main title in the first panel
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current, // Trigger on the main section
            start: 'top 70%', // Animation starts when section top is 70% in view
            end: 'top 30%',   // Animation completes when section top is 30% in view
            scrub: true,
            // markers: true, // Uncomment for debugging
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Animation for the introductory text in the first panel
      gsap.fromTo(introTextRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%', // Starts slightly after the title
            end: 'top 20%',
            scrub: true,
            // markers: true, // Uncomment for debugging
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Staggered animation for the feature boxes in the second panel
      boxRefs.current.forEach((box, index) => {
        gsap.fromTo(box,
          { opacity: 0, scale: 0.8, y: 100 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.8,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: box, // Each box triggers its own animation
              start: 'top 90%', // Animation starts when the box is 90% in view
              end: 'bottom 20%', // Animation completes when the box is 20% from bottom
              scrub: true,
              // markers: true, // Uncomment for debugging
              toggleActions: 'play none none reverse',
            }
          }
        );
      });

      // Subtle background color change animation for the entire section as it scrolls
      gsap.to(sectionRef.current, {
        backgroundColor: '#2C2C2C', // Example: change background color
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          // markers: true, // Uncomment for debugging
        }
      });

    }, sectionRef); // <- Scope all animations to the sectionRef

    return () => ctx.revert(); // <- Revert all animations on component unmount
  }, []);

  return (
    // Main Section2 container: 200vh height for two 100vh snap panels
    // overflow-y-scroll and snap-y snap-mandatory enable vertical scroll snapping
    <section
      ref={sectionRef}
      id="section2"
      className="
        w-screen h-[200vh] /* Make the section twice the viewport height */
        flex flex-col justify-start items-center /* Align content to top initially */
        bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D] /* Dark gradient background */
        relative z-10
        overflow-y-scroll snap-y snap-mandatory /* Enable scroll snap */
        overflow-x-hidden /* Prevent horizontal scroll */
      "
    >
      {/* Panel 1: Main Title & Introductory Text - Snaps to top */}
      <div className="
        h-screen w-full
        flex flex-col justify-center items-center
        text-center
        px-5 py-10 sm:px-10 lg:px-20
        snap-start /* This div will snap to the start of the viewport */
      ">
        <h2
          ref={titleRef}
          className="
            font-heading font-extrabold
            text-4xl sm:text-5xl lg:text-6xl xl:text-7xl /* Responsive font sizes */
            text-[--color-neon-blue] mb-8 sm:mb-10 lg:mb-12 /* Adjusted margin */
            max-w-5xl mx-auto /* Wider max-width for title */
            leading-tight /* Tighten line height for impact */
          "
        >
          Unleash Your Creativity with Advanced Features
        </h2>
        <p
          ref={introTextRef}
          className="
            font-body text-lg sm:text-xl md:text-2xl /* Responsive font sizes */
            text-gray-400 max-w-3xl mx-auto
            leading-relaxed /* More relaxed line height for readability */
          "
        >
          Discover how Reelify's cutting-edge tools empower you to transform raw content into viral sensations, effortlessly.
        </p>
      </div>

      {/* Panel 2: Animated Feature Boxes - Snaps to top */}
      <div className="
        h-screen w-full
        flex flex-col justify-center items-center
        text-center
        px-5 py-10 sm:px-10 lg:px-20
        snap-start /* This div will snap to the start of the viewport */
      ">
        <h3 className="
          font-heading font-bold
          text-3xl sm:text-4xl lg:text-5xl /* Responsive font sizes */
          text-[--color-off-white] mb-12 sm:mb-16 /* Adjusted margin */
          max-w-4xl mx-auto
        ">
          Dive Deeper into Reelify's Power
        </h3>
        <div className="
          grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
          gap-6 sm:gap-8 lg:gap-10 /* Responsive gaps */
          w-full max-w-6xl
        ">
          {/* Animated Box 1 */}
          <div
            ref={addToBoxRefs}
            className="
              bg-black/40 border border-white/10 rounded-xl p-6 sm:p-8 /* Responsive padding */
              flex flex-col items-center justify-center
              shadow-xl hover:shadow-2xl transition-shadow duration-300
            "
          >
            <span className="text-5xl mb-4 text-purple-400">⚡</span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[--color-off-white] mb-2">Dynamic Content Streams</h3>
            <p className="font-body text-sm sm:text-base text-gray-400 leading-relaxed">Pull content directly from various sources, including Reddit, Twitter, and more.</p>
          </div>

          {/* Animated Box 2 */}
          <div
            ref={addToBoxRefs}
            className="
              bg-black/40 border border-white/10 rounded-xl p-6 sm:p-8
              flex flex-col items-center justify-center
              shadow-xl hover:shadow-2xl transition-shadow duration-300
            "
          >
            <span className="text-5xl mb-4 text-green-400">🎨</span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[--color-off-white] mb-2">Customizable Templates</h3>
            <p className="font-body text-sm sm:text-base text-gray-400 leading-relaxed">Choose from a library of professional templates or create your own unique styles.</p>
          </div>

          {/* Animated Box 3 */}
          <div
            ref={addToBoxRefs}
            className="
              bg-black/40 border border-white/10 rounded-xl p-6 sm:p-8
              flex flex-col items-center justify-center
              shadow-xl hover:shadow-2xl transition-shadow duration-300
            "
          >
            <span className="text-5xl mb-4 text-blue-400">🔗</span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[--color-off-white] mb-2">Seamless Integrations</h3>
            <p className="font-body text-sm sm:text-base text-gray-400 leading-relaxed">Connect with your favorite editing tools and social media platforms effortlessly.</p>
          </div>

          {/* Animated Box 4 */}
          <div
            ref={addToBoxRefs}
            className="
              bg-black/40 border border-white/10 rounded-xl p-6 sm:p-8
              flex flex-col items-center justify-center
              shadow-xl hover:shadow-2xl transition-shadow duration-300
            "
          >
            <span className="text-5xl mb-4 text-yellow-400">⏱️</span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[--color-off-white] mb-2">Time-Saving Automation</h3>
            <p className="font-body text-sm sm:text-base text-gray-400 leading-relaxed">Automate repetitive tasks and focus on what truly matters: your content.</p>
          </div>

          {/* Animated Box 5 */}
          <div
            ref={addToBoxRefs}
            className="
              bg-black/40 border border-white/10 rounded-xl p-6 sm:p-8
              flex flex-col items-center justify-center
              shadow-xl hover:shadow-2xl transition-shadow duration-300
            "
          >
            <span className="text-5xl mb-4 text-red-400">📈</span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[--color-off-white] mb-2">Audience Growth Tools</h3>
            <p className="font-body text-sm sm:text-base text-gray-400 leading-relaxed">Leverage built-in tools to understand your audience and expand your reach.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section2;
