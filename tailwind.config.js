/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brutalist Base Tones
        'dark-grey': '#1A1A1A',
        'medium-grey': '#2C2C2C',
        'concrete-grey': '#A0A0A0',
        'light-grey': '#EAEAEA',
        'off-white': '#F5F5F5',

        // Neon Accents
        'neon-blue': '#00FFFF',
        'neon-pink': '#FF00FF',
        'lime-green': '#39FF14',

        // Funk Pop Accents
        'funk-orange': '#FF9900',
        'funk-yellow': '#FFFF00',
        'deep-purple': '#8A2BE2',
        'teal': '#00CED1',
      },
      fontFamily: {
        heading: ['Mona Sans', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      // Custom text-shadow for neon glow
      textShadow: {
        'neon-blue-glow': '0 0 15px rgba(0, 255, 255, 0.7)',
        'neon-pink-glow': '0 0 15px rgba(255, 0, 255, 0.7)',
        // You can add more glow effects here
      },
      // Custom box-shadow for brutalist offset and neon glow
      boxShadow: {
        'brutal-lg-neon-blue': '12px 12px 0 var(--tw-colors-neon-blue)',
        'glow-funk-orange': '0 0 15px rgba(255, 153, 0, 0.5)',
        'glow-funk-yellow-lg': '0 0 25px rgba(255, 255, 0, 0.8)',
      },
      // Custom clip-paths for brutalist shapes
      clipPath: {
        'brutal-trapezoid': 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
      },
      // Custom animations
      keyframes: {
        fadeInSlideUp: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-slide-up': 'fadeInSlideUp 0.6s forwards',
      },
    },
  },
  plugins: [
    // If you need custom utility plugins for textShadow or clipPath that aren't available by default
    // you might need to install and include a Tailwind CSS plugin, e.g., tailwindcss-textshadow
    // For clip-path, you might need a plugin like 'tailwindcss-clip-path' or define it directly in CSS.
    // For simplicity, I'll add textShadow and clipPath as custom utilities here directly if a plugin is not used.
    function({ addUtilities, theme }) {
      const newUtilities = {
        '.text-shadow-neon-blue-glow': {
          textShadow: theme('textShadow.neon-blue-glow'),
        },
        '.text-shadow-neon-pink-glow': {
          textShadow: theme('textShadow.neon-pink-glow'),
        },
        '.clip-brutal-trapezoid': {
          clipPath: theme('clipPath.brutal-trapezoid'),
        },
      }
      addUtilities(newUtilities, ['responsive', 'hover'])
    }
  ],
}