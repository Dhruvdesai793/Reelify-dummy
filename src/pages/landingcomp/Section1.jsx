// src/pages/Section1.jsx
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollVelocity from '../../blocks/TextAnimations/ScrollVelocity/ScrollVelocity';
import SpotlightCard from '../../blocks/Components/SpotlightCard/SpotlightCard';
import {
  Zap,
  Share2,
  TrendingUp,
  MessageSquare,
  Film,
  SlidersHorizontal,
} from 'lucide-react';

const Section1 = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 1.2,
        ease: 'power3.out',
      }
    );
  }, []);

  const velocityTextsTop = [
    "YOUR VISION. AMPLIFIED. BRUTALLY.",
    "REVOLUTIONIZE YOUR ONLINE PRESENCE.",
    "CUT THROUGH THE NOISE.",
    "WE BUILD DIGITAL EXPERIENCES.",
  ];

  const velocityTextsBottom = [
    "INNOVATE. CREATE. DOMINATE.",
    "BUILD YOUR LEGACY.",
  ];

  const features = [
    {
      icon: <Zap size={64} />,
      title: "AI-Powered Editing",
      description: "Automated highlight detection and intelligent scene cutting for optimal reel creation.",
      color: "text-lime-400",
    },
    {
      icon: <Share2 size={64} />,
      title: "Multi-Platform Export",
      description: "Directly publish to YouTube Shorts, Instagram Reels, TikTok, and other social media platforms.",
      color: "text-yellow-400",
    },
    {
      icon: <TrendingUp size={64} />,
      title: "Performance Analytics",
      description: "Track reel performance with integrated analytics to optimize your content strategy.",
      color: "text-teal-400",
    },
    {
      icon: <MessageSquare size={64} />,
      title: "Reddit Post Integration",
      description: "Effortlessly convert Reddit posts and comments into engaging short-form videos.",
      color: "text-red-500",
    },
    {
      icon: <Film size={64} />,
      title: "Custom Clip Upload",
      description: "Upload your own video clips to seamlessly integrate into your automated reels.",
      color: "text-blue-400",
    },
    {
      icon: <SlidersHorizontal size={64} />,
      title: "Customization Options",
      description: "Fine-tune video styles, music, and text overlays with intuitive customization tools.",
      color: "text-purple-400",
    },
  ];

  return (
    <div
      className="w-full min-h-screen bg-gray-900 flex flex-col justify-start items-center relative overflow-x-hidden"
      style={{
        background: 'linear-gradient(180deg, #0A0A0A 0%, #1A1A1A 100%)',
      }}
    >
      {/* ScrollVelocity Headlines */}
      <section className="w-full min-h-screen py-32 flex flex-col justify-center items-center">
        <ScrollVelocity
          scrollContainerRef={null}
          texts={velocityTextsTop}
          velocity={-80}
          numCopies={8}
          damping={30}
          stiffness={300}
          velocityMapping={{ input: [-200, 200], output: [-30, 30] }}
          parallaxClassName="w-full text-center py-4 flex justify-center items-center"
          parallaxStyle={{
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(8px)',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
          scrollerClassName="text-white font-extrabold text-4xl sm:text-5xl md:text-6xl uppercase tracking-[-0.05em] leading-none"
          scrollerStyle={{ textShadow: '0 0 20px rgba(0,255,255,0.4)' }}
        />
        <ScrollVelocity
          scrollContainerRef={null}
          texts={velocityTextsBottom}
          velocity={-80}
          numCopies={8}
          damping={20}
          stiffness={100}
          velocityMapping={{ input: [-200, 200], output: [-30, 30] }}
          parallaxClassName="w-full text-center py-4 mt-10 flex justify-center items-center"
          parallaxStyle={{
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(8px)',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
          scrollerClassName="text-white font-extrabold text-2xl sm:text-3xl md:text-4xl uppercase tracking-[-0.03em] leading-none"
          scrollerStyle={{ textShadow: '0 0 15px rgba(255,0,255,0.4)' }}
        />
      </section>

      {/* Feature Cards */}
      <section className="w-full min-h-screen py-20 px-6 sm:px-10 lg:px-20 flex flex-col justify-center items-center">
        <div className="max-w-7xl w-full text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-16">
            Key Features of Reelify
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((feature, idx) => (
              <SpotlightCard
                key={idx}
                ref={(el) => (cardsRef.current[idx] = el)}
                className="flex flex-col items-center text-center p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg shadow-[0_0_40px_rgba(255,255,255,0.05)] transition-all hover:scale-[1.02]"
              >
                <div className={`${feature.color} mb-5`}>{feature.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300 text-base leading-relaxed">{feature.description}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Section1;
