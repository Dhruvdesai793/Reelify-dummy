import React, { useState, useEffect, useRef } from 'react'; // Added useRef
import SpotlightCard from '../../blocks/Components/SpotlightCard/SpotlightCard';
import { Upload, Scissors, Rocket, MessageSquare, Film, SlidersHorizontal } from 'lucide-react'; // Added MessageSquare, Film, SlidersHorizontal for completeness
import './section0.css'; // Import the dedicated CSS file
import { motion, useScroll, useTransform } from "framer-motion"; // Imported motion, useScroll, useTransform

const Section0 = () => {
  const ref = useRef(null); // Create a ref for the section
  const { scrollYProgress } = useScroll({ target: ref }); // Track scroll progress of the section

  // Parallax effect for the hero content box
  const yBox = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]); // Moves down as you scroll, creating a parallax effect

  return (
    <div
      ref={ref} // Attach ref to the main div
      className="min-h-screen section0-bg h-auto text-white font-sans overflow-x-hidden relative" // Applied section0-bg class
    >
      {/* Hero Section - Main landing view */}
      <section
        id="hero"
        className="
          w-screen h-screen
          flex flex-col justify-center items-center
          text-center
          px-5 py-10 sm:px-10 sm:py-10 lg:px-20 lg:py-20
          overflow-hidden
          relative
        "
      >
        {/* Frosted Glass Container - Centered and Responsive */}
        <motion.div // Use motion.div for Framer Motion animation
            className="
            hero-content-box /* Custom class for premium styling */
            rounded-xl
            w-full max-w-4xl /* Responsive width */
            min-h-[50vh] h-auto /* Responsive height */
            mx-auto /* Center horizontally */
            relative
            z-10
            p-6 sm:p-8 lg:p-10 /* Added padding for content */
            flex flex-col justify-center items-center /* Centered content within the box */
            "
            style={{ y: yBox }} // Apply parallax transformation
        >
          {/* Reelify Text - Using mona-sans-normal as requested */}
          <span
            className="
              text-2xl sm:text-3xl lg:text-4xl
              font-semibold text-center mona-sans-normal
              block mb-4
            "
          >
            Reelify
          </span>
            {/* Main Heading */}
            <h1
                className="
                font-heading font-extrabold
                text-5xl sm:text-6xl lg:text-7xl xl:text-8xl /* Enhanced responsive font sizes */
                leading-tight mb-8 sm:mb-10 lg:mb-12
                w-full
                mx-auto
                max-w-3xl
                "
            >
                AI-Powered Short-Form Video Creation
            </h1>
            {/* Main Paragraph */}
            <p
                className="
                font-body font-light
                text-lg sm:text-xl md:text-2xl
                max-w-2xl
                mx-auto
                leading-relaxed mb-8
                "
            >
                Transform your long-form content into captivating YouTube Shorts and Instagram Reels, effortlessly. Save time, grow your audience, and dominate social media.
            </p>
        </motion.div>
      </section>

      {/* How It Works Section - Enhanced Layout and Typography */}
      <section id="how-it-works" className="py-20 relative z-20 how-it-works-section">
        <div className="section0-content-container text-center">
          <h2 className="
            text-4xl sm:text-5xl lg:text-6xl
            font-extrabold mb-12 sm:mb-16
            max-w-4xl mx-auto
          ">
            How Reelify Works: Simple Steps to Viral Content
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {/* Step 1 - SpotlightCard */}
            <SpotlightCard className="grid-card-item flex flex-col items-center p-6 sm:p-8 rounded-xl shadow-lg text-center">
              <div className="text-purple-500 text-6xl mb-4">
                <Upload size={80} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3">1. Upload Your Content</h3>
              <p className="text-base sm:text-lg leading-relaxed">Seamlessly upload your long-form videos from YouTube, cloud storage, or your device.</p>
            </SpotlightCard>

            {/* Step 2 - SpotlightCard */}
            <SpotlightCard className="grid-card-item flex flex-col items-center p-6 sm:p-8 rounded-xl shadow-lg text-center">
              <div className="text-blue-500 text-6xl mb-4">
                <Scissors size={80} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3">2. Let AI Do the Work</h3>
              <p className="text-base sm:text-lg leading-relaxed">Our AI analyzes your video, identifies highlights, and generates multiple short-form reel drafts.</p>
            </SpotlightCard>

            {/* Step 3 - SpotlightCard */}
            <SpotlightCard className="grid-card-item flex flex-col items-center p-6 sm:p-8 rounded-xl shadow-lg text-center">
              <div className="text-green-500 text-6xl mb-4">
                <Rocket size={80} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3">3. Review & Publish</h3>
              <p className="text-base sm:text-lg leading-relaxed">Review, make quick edits, and publish directly to YouTube Shorts, Instagram Reels, and more!</p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Call to Action Section - Enhanced Layout and Typography */}
      <section id="cta" className="py-20 text-center relative z-20 cta-section">
        <div className="section0-content-container text-center">
          <h2 className="
            text-4xl sm:text-5xl lg:text-6xl
            font-extrabold text-white mb-6 sm:mb-8
            max-w-4xl mx-auto
          ">
            Ready to Supercharge Your Social Media?
          </h2>
          <p className="
            text-xl sm:text-2xl lg:text-3xl
            text-purple-100 mb-10 sm:mb-12
            max-w-3xl mx-auto
            leading-relaxed
          ">
            Join thousands of creators who are saving hours and boosting engagement with Reelify.
          </p>
          <button className="
            bg-white text-indigo-700 font-bold py-4 px-10 rounded-full
            shadow-xl hover:shadow-2xl transition-all duration-300 ease-in-out
            transform hover:-translate-y-2 text-xl
          ">
            Get Started Free
          </button>
        </div>
      </section>
    </div>
  );
};

export default Section0;