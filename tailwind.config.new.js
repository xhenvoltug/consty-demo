/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // PRIMARY PALETTE B - Deep Blue Authority (Backgrounds, Containers, Trust)
        primary: {
          50: '#f0f7ff',   // Lightest - soft backgrounds
          100: '#b9d6f2',  // Light - hover states, subtle cards
          200: '#8cb8e8',  // Light-medium - borders, dividers
          300: '#5f9ade',  // Medium - secondary text
          400: '#0353a4',  // Core brand - primary buttons, links
          500: '#006daa',  // Main brand - primary actions
          600: '#003559',  // Dark - headings, emphasis
          700: '#061a40',  // Darkest - dark mode backgrounds
          800: '#041229',  // Ultra dark - dark mode containers
          900: '#020b17',  // Near black - dark mode base
        },

        // SECONDARY PALETTE A - Cyan-Aqua Innovation (Progress, Data, Tech)
        secondary: {
          50: '#f0f9ff',   // Lightest tint
          100: '#80ffdb',  // Bright aqua - success states, completion
          200: '#72efdd',  // Light aqua - positive feedback
          300: '#64dfdf',  // Medium aqua - progress bars
          400: '#56cfe1',  // Core aqua - interactive elements
          500: '#48bfe3',  // Main cyan - data visualization
          600: '#4ea8de',  // Deep cyan - charts, graphs
          700: '#5390d9',  // Blue-cyan - information
          800: '#5e60ce',  // Purple-blue - innovation elements
          900: '#6930c3',  // Deep purple - premium features
        },

        // ACCENT PALETTE C - Magenta-Purple Energy (CTAs, Alerts, Highlights)
        accent: {
          50: '#fef5ff',   // Lightest tint
          100: '#4cc9f0',  // Bright blue - info states
          200: '#4895ef',  // Sky blue - information
          300: '#4361ee',  // Royal blue - emphasis
          400: '#3f37c9',  // Purple-blue - premium
          500: '#3a0ca3',  // Deep purple - luxury
          600: '#480ca8',  // Rich purple - prestige
          700: '#560bad',  // Vivid purple - energy
          800: '#7209b7',  // Magenta-purple - attention
          900: '#b5179e',  // Hot magenta - urgent actions
          950: '#f72585',  // Hot pink - critical alerts
        },

        // TERTIARY PALETTE D - Lavender Elegance (Soft Accents, Micro-interactions)
        tertiary: {
          50: '#fdfcff',   // Near white
          100: '#e0c3fc',  // Soft lavender - gentle states
          200: '#ddbdfc',  // Light purple - hover effects
          300: '#dab6fc',  // Medium lavender - secondary actions
          400: '#cbb2fe',  // Pastel purple - disabled states
          500: '#bbadff',  // Lavender - subtle highlights
          600: '#ada7ff',  // Medium purple - secondary emphasis
          700: '#9fa0ff',  // Blue-purple - calm interactions
          800: '#8e94f2',  // Periwinkle - soft focus
          900: '#8187dc',  // Steel purple - muted elements
          950: '#757bc8',  // Deep lavender - secondary dark
        },

        // SEMANTIC COLORS (Using palette combinations)
        success: {
          50: '#f0fdf9',
          100: '#80ffdb',  // From Palette A
          200: '#72efdd',
          300: '#64dfdf',
          400: '#56cfe1',
          500: '#48bfe3',  // Main success
          600: '#4ea8de',
          700: '#5390d9',
          800: '#0353a4',  // From Palette B
          900: '#003559',
        },

        warning: {
          50: '#fffbeb',
          100: '#e0c3fc',  // Soft from Palette D
          200: '#dab6fc',
          300: '#cbb2fe',
          400: '#bbadff',
          500: '#9fa0ff',  // Main warning (calm alertness)
          600: '#8e94f2',
          700: '#757bc8',
          800: '#560bad',  // From Palette C
          900: '#480ca8',
        },

        error: {
          50: '#fef5ff',
          100: '#fce3ff',
          200: '#f72585',  // From Palette C - hot pink
          300: '#b5179e',
          400: '#7209b7',
          500: '#560bad',  // Main error
          600: '#480ca8',
          700: '#3a0ca3',
          800: '#061a40',  // Dark from Palette B
          900: '#020b17',
        },

        info: {
          50: '#f0f9ff',
          100: '#4cc9f0',  // From Palette C
          200: '#4895ef',
          300: '#4361ee',
          400: '#3f37c9',
          500: '#5390d9',  // Main info (from Palette A)
          600: '#0353a4',  // From Palette B
          700: '#006daa',
          800: '#003559',
          900: '#061a40',
        },

        // NEUTRAL GRAYS (Derived from Palette B for consistency)
        neutral: {
          50: '#f8fafc',   // From primary-50 tint
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },

        // DARK MODE SPECIFIC (Using Palette B dark shades)
        dark: {
          0: '#020b17',    // Base darkest
          50: '#041229',   // Slightly lighter
          100: '#061a40',  // Dark containers
          200: '#0a2a5c',  // Elevated elements
          300: '#0e3a78',  // Borders
          400: '#124a94',  // Muted elements
          500: '#1659af',  // Medium elements
          600: '#3a7bc8',  // Lighter elements
          700: '#5f9ade',  // Light text
          800: '#8cb8e8',  // Lighter text
          900: '#b9d6f2',  // Lightest text
        },
      },

      // GRADIENTS
      backgroundImage: {
        // Primary Gradients (Palette B - Professional)
        'gradient-primary': 'linear-gradient(135deg, #0353a4 0%, #006daa 50%, #003559 100%)',
        'gradient-primary-soft': 'linear-gradient(135deg, #b9d6f2 0%, #0353a4 100%)',
        'gradient-primary-dark': 'linear-gradient(135deg, #003559 0%, #061a40 100%)',
        
        // Secondary Gradients (Palette A - Innovation)
        'gradient-secondary': 'linear-gradient(135deg, #5390d9 0%, #48bfe3 50%, #56cfe1 100%)',
        'gradient-cyber': 'linear-gradient(135deg, #6930c3 0%, #5e60ce 50%, #4ea8de 100%)',
        'gradient-aqua': 'linear-gradient(135deg, #64dfdf 0%, #72efdd 50%, #80ffdb 100%)',
        
        // Accent Gradients (Palette C - Energy)
        'gradient-accent': 'linear-gradient(135deg, #7209b7 0%, #560bad 50%, #480ca8 100%)',
        'gradient-hot': 'linear-gradient(135deg, #f72585 0%, #b5179e 50%, #7209b7 100%)',
        'gradient-purple': 'linear-gradient(135deg, #560bad 0%, #3a0ca3 50%, #3f37c9 100%)',
        'gradient-neon': 'linear-gradient(135deg, #4cc9f0 0%, #4895ef 50%, #4361ee 100%)',
        
        // Tertiary Gradients (Palette D - Elegance)
        'gradient-elegant': 'linear-gradient(135deg, #757bc8 0%, #bbadff 50%, #e0c3fc 100%)',
        'gradient-lavender': 'linear-gradient(135deg, #8e94f2 0%, #ada7ff 50%, #cbb2fe 100%)',
        'gradient-soft': 'linear-gradient(135deg, #dab6fc 0%, #e0c3fc 100%)',
        
        // Multi-palette Combinations
        'gradient-hero': 'linear-gradient(135deg, #0353a4 0%, #5390d9 50%, #56cfe1 100%)',
        'gradient-success': 'linear-gradient(135deg, #48bfe3 0%, #64dfdf 50%, #80ffdb 100%)',
        'gradient-premium': 'linear-gradient(135deg, #560bad 0%, #6930c3 50%, #5390d9 100%)',
        'gradient-mesh': 'radial-gradient(at 40% 20%, #0353a4 0px, transparent 50%), radial-gradient(at 80% 80%, #5390d9 0px, transparent 50%), radial-gradient(at 0% 50%, #6930c3 0px, transparent 50%)',
      },

      // BOX SHADOWS
      boxShadow: {
        'glow-primary': '0 0 20px rgba(3, 83, 164, 0.4), 0 0 40px rgba(3, 83, 164, 0.2)',
        'glow-secondary': '0 0 20px rgba(72, 191, 227, 0.4), 0 0 40px rgba(72, 191, 227, 0.2)',
        'glow-accent': '0 0 20px rgba(86, 11, 173, 0.4), 0 0 40px rgba(86, 11, 173, 0.2)',
        'glow-hot': '0 0 20px rgba(247, 37, 133, 0.5), 0 0 40px rgba(247, 37, 133, 0.3)',
        'glow-lavender': '0 0 15px rgba(187, 173, 255, 0.3), 0 0 30px rgba(187, 173, 255, 0.15)',
        'elevation-sm': '0 2px 8px rgba(6, 26, 64, 0.08), 0 1px 4px rgba(6, 26, 64, 0.04)',
        'elevation-md': '0 4px 16px rgba(6, 26, 64, 0.12), 0 2px 8px rgba(6, 26, 64, 0.06)',
        'elevation-lg': '0 8px 24px rgba(6, 26, 64, 0.16), 0 4px 12px rgba(6, 26, 64, 0.08)',
        'elevation-xl': '0 12px 32px rgba(6, 26, 64, 0.20), 0 6px 16px rgba(6, 26, 64, 0.10)',
        'neon-primary': '0 0 10px rgba(3, 83, 164, 0.6), 0 0 20px rgba(3, 83, 164, 0.4), 0 0 30px rgba(3, 83, 164, 0.2)',
        'neon-secondary': '0 0 10px rgba(72, 191, 227, 0.6), 0 0 20px rgba(72, 191, 227, 0.4), 0 0 30px rgba(72, 191, 227, 0.2)',
        'neon-accent': '0 0 10px rgba(114, 9, 183, 0.6), 0 0 20px rgba(114, 9, 183, 0.4), 0 0 30px rgba(114, 9, 183, 0.2)',
      },

      // TYPOGRAPHY
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Clash Display', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },

      fontSize: {
        'display-2xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-xl': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-lg': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '700' }],
        'display-md': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '600' }],
        'display-sm': ['1.875rem', { lineHeight: '1.3', fontWeight: '600' }],
      },

      // SPACING (8px grid)
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },

      // BORDER RADIUS
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
      },

      // ANIMATIONS
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'gradient-x': 'gradientX 15s ease infinite',
        'gradient-y': 'gradientY 15s ease infinite',
        'gradient-xy': 'gradientXY 15s ease infinite',
      },

      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(3, 83, 164, 0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(72, 191, 227, 0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        gradientY: {
          '0%, 100%': { backgroundPosition: '50% 0%' },
          '50%': { backgroundPosition: '50% 100%' },
        },
        gradientXY: {
          '0%, 100%': { backgroundPosition: '0% 0%' },
          '25%': { backgroundPosition: '100% 0%' },
          '50%': { backgroundPosition: '100% 100%' },
          '75%': { backgroundPosition: '0% 100%' },
        },
      },

      // TRANSITIONS
      transitionDuration: {
        'elegant': '400ms',
      },

      transitionTimingFunction: {
        'elegant': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};
