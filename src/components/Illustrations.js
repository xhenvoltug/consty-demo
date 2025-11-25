'use client';

export const ConstructionIllustration = ({ className = "w-full h-full" }) => (
  <svg
    className={className}
    viewBox="0 0 800 600"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Background Grid */}
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.1"/>
      </pattern>
      
      {/* Gradients */}
      <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0066ff" />
        <stop offset="100%" stopColor="#003d99" />
      </linearGradient>
      
      <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00e6e6" />
        <stop offset="100%" stopColor="#0066ff" />
      </linearGradient>
      
      <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffb300" />
        <stop offset="100%" stopColor="#ff8800" />
      </linearGradient>
    </defs>
    
    <rect width="800" height="600" fill="url(#grid)" />
    
    {/* Building Structure */}
    <g className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
      {/* Foundation */}
      <rect x="100" y="450" width="600" height="20" fill="url(#primaryGrad)" opacity="0.8" rx="4"/>
      
      {/* Main Structure - Left Tower */}
      <rect x="150" y="250" width="150" height="200" fill="url(#primaryGrad)" opacity="0.6" rx="8"/>
      <rect x="170" y="270" width="30" height="40" fill="url(#accentGrad)" rx="4"/>
      <rect x="220" y="270" width="30" height="40" fill="url(#accentGrad)" rx="4"/>
      <rect x="170" y="330" width="30" height="40" fill="url(#accentGrad)" rx="4"/>
      <rect x="220" y="330" width="30" height="40" fill="url(#accentGrad)" rx="4"/>
      <rect x="170" y="390" width="30" height="40" fill="url(#accentGrad)" rx="4"/>
      <rect x="220" y="390" width="30" height="40" fill="url(#accentGrad)" rx="4"/>
      
      {/* Main Structure - Right Tower */}
      <rect x="500" y="200" width="180" height="250" fill="url(#primaryGrad)" opacity="0.7" rx="8"/>
      <rect x="520" y="220" width="35" height="45" fill="url(#accentGrad)" rx="4"/>
      <rect x="575" y="220" width="35" height="45" fill="url(#accentGrad)" rx="4"/>
      <rect x="630" y="220" width="35" height="45" fill="url(#accentGrad)" rx="4"/>
      <rect x="520" y="285" width="35" height="45" fill="url(#accentGrad)" rx="4"/>
      <rect x="575" y="285" width="35" height="45" fill="url(#accentGrad)" rx="4"/>
      <rect x="630" y="285" width="35" height="45" fill="url(#accentGrad)" rx="4"/>
      <rect x="520" y="350" width="35" height="45" fill="url(#accentGrad)" rx="4"/>
      <rect x="575" y="350" width="35" height="45" fill="url(#accentGrad)" rx="4"/>
      <rect x="630" y="350" width="35" height="45" fill="url(#accentGrad)" rx="4"/>
      
      {/* Center Building */}
      <rect x="320" y="300" width="160" height="150" fill="url(#primaryGrad)" opacity="0.65" rx="8"/>
      <rect x="340" y="320" width="30" height="35" fill="url(#accentGrad)" rx="4"/>
      <rect x="390" y="320" width="30" height="35" fill="url(#accentGrad)" rx="4"/>
      <rect x="440" y="320" width="30" height="35" fill="url(#accentGrad)" rx="4"/>
      <rect x="340" y="375" width="30" height="35" fill="url(#accentGrad)" rx="4"/>
      <rect x="390" y="375" width="30" height="35" fill="url(#accentGrad)" rx="4"/>
      <rect x="440" y="375" width="30" height="35" fill="url(#accentGrad)" rx="4"/>
    </g>
    
    {/* Crane */}
    <g className="animate-float" style={{ transformOrigin: '350px 150px' }}>
      {/* Crane Base */}
      <rect x="340" y="350" width="20" height="100" fill="url(#amberGrad)" rx="2"/>
      
      {/* Crane Tower */}
      <rect x="344" y="150" width="12" height="200" fill="url(#amberGrad)" rx="2"/>
      
      {/* Crane Arm */}
      <rect x="200" y="145" width="300" height="8" fill="url(#amberGrad)" rx="2"/>
      
      {/* Crane Cable */}
      <line x1="280" y1="153" x2="280" y2="220" stroke="url(#amberGrad)" strokeWidth="2"/>
      
      {/* Crane Hook */}
      <rect x="272" y="220" width="16" height="12" fill="url(#amberGrad)" rx="2"/>
    </g>
    
    {/* Floating Elements */}
    <g className="animate-float" style={{ animationDelay: '0.5s', transformOrigin: '650px 100px' }}>
      <circle cx="650" cy="100" r="30" fill="url(#accentGrad)" opacity="0.3"/>
      <circle cx="650" cy="100" r="20" fill="url(#accentGrad)" opacity="0.5"/>
    </g>
    
    <g className="animate-float" style={{ animationDelay: '1s', transformOrigin: '120px 180px' }}>
      <circle cx="120" cy="180" r="25" fill="url(#primaryGrad)" opacity="0.3"/>
      <circle cx="120" cy="180" r="15" fill="url(#primaryGrad)" opacity="0.5"/>
    </g>
    
    {/* Blueprint Lines */}
    <g opacity="0.2" stroke="url(#accentGrad)" strokeWidth="1" strokeDasharray="5,5">
      <line x1="100" y1="250" x2="300" y2="250"/>
      <line x1="500" y1="200" x2="700" y2="200"/>
      <line x1="150" y1="450" x2="150" y2="250"/>
      <line x1="680" y1="450" x2="680" y2="200"/>
    </g>
  </svg>
);

export const DashboardIllustration = ({ className = "w-full h-full" }) => (
  <svg
    className={className}
    viewBox="0 0 600 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="dashGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0066ff" />
        <stop offset="100%" stopColor="#00e6e6" />
      </linearGradient>
    </defs>
    
    {/* Dashboard Screen */}
    <rect x="50" y="50" width="500" height="300" rx="12" fill="url(#dashGrad)" opacity="0.1" stroke="url(#dashGrad)" strokeWidth="2"/>
    
    {/* Stats Cards */}
    <rect x="80" y="80" width="100" height="60" rx="8" fill="url(#dashGrad)" opacity="0.3"/>
    <rect x="200" y="80" width="100" height="60" rx="8" fill="url(#dashGrad)" opacity="0.4"/>
    <rect x="320" y="80" width="100" height="60" rx="8" fill="url(#dashGrad)" opacity="0.5"/>
    <rect x="440" y="80" width="100" height="60" rx="8" fill="url(#dashGrad)" opacity="0.6"/>
    
    {/* Chart */}
    <g className="animate-scale-in" style={{ animationDelay: '0.3s' }}>
      <polyline
        points="80,280 120,240 160,260 200,220 240,240 280,200 320,220 360,180 400,200 440,160 480,180 520,140"
        stroke="url(#dashGrad)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="80,280 120,240 160,260 200,220 240,240 280,200 320,220 360,180 400,200 440,160 480,180 520,140 520,320 80,320"
        fill="url(#dashGrad)"
        opacity="0.2"
      />
    </g>
  </svg>
);

export const TeamIllustration = ({ className = "w-full h-full" }) => (
  <svg
    className={className}
    viewBox="0 0 400 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="teamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffb300" />
        <stop offset="100%" stopColor="#ff8800" />
      </linearGradient>
    </defs>
    
    {/* Team Members */}
    <g className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
      <circle cx="100" cy="120" r="30" fill="url(#teamGrad)" opacity="0.7"/>
      <rect x="75" y="160" width="50" height="70" rx="8" fill="url(#teamGrad)" opacity="0.5"/>
    </g>
    
    <g className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
      <circle cx="200" cy="100" r="35" fill="url(#teamGrad)" opacity="0.8"/>
      <rect x="172" y="145" width="56" height="80" rx="8" fill="url(#teamGrad)" opacity="0.6"/>
    </g>
    
    <g className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
      <circle cx="300" cy="120" r="30" fill="url(#teamGrad)" opacity="0.7"/>
      <rect x="275" y="160" width="50" height="70" rx="8" fill="url(#teamGrad)" opacity="0.5"/>
    </g>
    
    {/* Connection Lines */}
    <line x1="125" y1="140" x2="175" y2="130" stroke="url(#teamGrad)" strokeWidth="2" opacity="0.4" strokeDasharray="5,5"/>
    <line x1="230" y1="130" x2="275" y2="140" stroke="url(#teamGrad)" strokeWidth="2" opacity="0.4" strokeDasharray="5,5"/>
  </svg>
);

export const SecurityIllustration = ({ className = "w-full h-full" }) => (
  <svg
    className={className}
    viewBox="0 0 300 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="secGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
    </defs>
    
    {/* Shield */}
    <path
      d="M 150 50 L 230 90 L 230 160 Q 230 220 150 250 Q 70 220 70 160 L 70 90 Z"
      fill="url(#secGrad)"
      opacity="0.7"
      className="animate-scale-in"
    />
    
    {/* Check Mark */}
    <polyline
      points="120,150 145,175 190,120"
      stroke="white"
      strokeWidth="8"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="animate-fade-in"
      style={{ animationDelay: '0.5s' }}
    />
    
    {/* Orbiting Dots */}
    <circle cx="150" cy="150" r="90" stroke="url(#secGrad)" strokeWidth="1" opacity="0.3" fill="none" strokeDasharray="5,5"/>
    <circle cx="150" cy="60" r="6" fill="url(#secGrad)" className="animate-pulse-slow"/>
    <circle cx="240" cy="150" r="6" fill="url(#secGrad)" className="animate-pulse-slow" style={{ animationDelay: '0.3s' }}/>
    <circle cx="150" cy="240" r="6" fill="url(#secGrad)" className="animate-pulse-slow" style={{ animationDelay: '0.6s' }}/>
    <circle cx="60" cy="150" r="6" fill="url(#secGrad)" className="animate-pulse-slow" style={{ animationDelay: '0.9s' }}/>
  </svg>
);

export const AnalyticsIllustration = ({ className = "w-full h-full" }) => (
  <svg
    className={className}
    viewBox="0 0 400 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="analyticsGrad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0066ff" />
        <stop offset="100%" stopColor="#00e6e6" />
      </linearGradient>
    </defs>
    
    {/* Bar Chart */}
    <g className="animate-fade-in-up">
      <rect x="50" y="180" width="40" height="70" rx="4" fill="url(#analyticsGrad)" opacity="0.6" style={{ animationDelay: '0.1s' }}/>
      <rect x="110" y="140" width="40" height="110" rx="4" fill="url(#analyticsGrad)" opacity="0.7" style={{ animationDelay: '0.2s' }}/>
      <rect x="170" y="100" width="40" height="150" rx="4" fill="url(#analyticsGrad)" opacity="0.8" style={{ animationDelay: '0.3s' }}/>
      <rect x="230" y="120" width="40" height="130" rx="4" fill="url(#analyticsGrad)" opacity="0.7" style={{ animationDelay: '0.4s' }}/>
      <rect x="290" y="80" width="40" height="170" rx="4" fill="url(#analyticsGrad)" opacity="0.9" style={{ animationDelay: '0.5s' }}/>
    </g>
    
    {/* Trend Line */}
    <polyline
      points="70,200 130,160 190,120 250,140 310,100"
      stroke="url(#analyticsGrad)"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
      className="animate-fade-in"
      style={{ animationDelay: '0.6s' }}
    />
    
    {/* Data Points */}
    <circle cx="70" cy="200" r="5" fill="#ffb300" className="animate-pulse-slow" style={{ animationDelay: '0.7s' }}/>
    <circle cx="130" cy="160" r="5" fill="#ffb300" className="animate-pulse-slow" style={{ animationDelay: '0.8s' }}/>
    <circle cx="190" cy="120" r="5" fill="#ffb300" className="animate-pulse-slow" style={{ animationDelay: '0.9s' }}/>
    <circle cx="250" cy="140" r="5" fill="#ffb300" className="animate-pulse-slow" style={{ animationDelay: '1s' }}/>
    <circle cx="310" cy="100" r="5" fill="#ffb300" className="animate-pulse-slow" style={{ animationDelay: '1.1s' }}/>
  </svg>
);
