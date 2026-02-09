import Widget from '/js/core/Widget.js';

export default class NeonCardWidget extends Widget {
    generate(t, data = {}) {
        const { width, height } = this.config;
        const username = (data.username || 'USER').toUpperCase();

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes neon-flicker {
          0%, 100% { opacity: 1; filter: drop-shadow(0 0 5px ${t.accent}) drop-shadow(0 0 10px ${t.accent}); }
          5% { opacity: 0.8; }
          10% { opacity: 1; }
          15% { opacity: 0.7; }
          20% { opacity: 1; }
          50% { opacity: 1; }
          52% { opacity: 0.6; }
          54% { opacity: 1; }
          90% { opacity: 1; }
          92% { opacity: 0.5; }
          94% { opacity: 1; }
        }
        @keyframes border-flow {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 100; }
        }
        .neon-text {
          animation: neon-flicker 3s infinite;
        }
        .neon-border {
          stroke-dasharray: 10 5;
          animation: border-flow 2s linear infinite;
        }
        .energy-boost .neon-text {
          animation-duration: 0.5s;
        }
        .energy-boost .neon-border {
          animation-duration: 0.5s;
        }
      </style>

      <defs>
        <linearGradient id="neon-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${t.accent}"/>
          <stop offset="50%" stop-color="${t.secondary || t.accent}"/>
          <stop offset="100%" stop-color="${t.accent}"/>
        </linearGradient>
        
        <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur1"/>
          <feGaussianBlur stdDeviation="8" result="blur2"/>
          <feMerge>
            <feMergeNode in="blur2"/>
            <feMergeNode in="blur1"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        
        <mask id="text-mask">
          <rect width="100%" height="100%" fill="white"/>
        </mask>
      </defs>

      <!-- Background -->
      <rect x="20" y="20" width="460" height="160" rx="15" fill="${t.bg}" opacity="0.9"/>

      <!-- Animated border -->
      <rect x="25" y="25" width="450" height="150" rx="12" fill="none" stroke="url(#neon-grad)" stroke-width="3" class="neon-border" filter="url(#neon-glow)"/>

      <!-- Inner decoration -->
      <rect x="35" y="35" width="430" height="130" rx="8" fill="${t.card}" stroke="${t.accent}" stroke-width="1" opacity="0.5"/>

      <!-- Corner accents -->
      <path d="M35 60 L35 35 L60 35" fill="none" stroke="${t.accent}" stroke-width="2" class="neon-text"/>
      <path d="M440 35 L465 35 L465 60" fill="none" stroke="${t.accent}" stroke-width="2" class="neon-text"/>
      <path d="M35 140 L35 165 L60 165" fill="none" stroke="${t.accent}" stroke-width="2" class="neon-text"/>
      <path d="M440 165 L465 165 L465 140" fill="none" stroke="${t.accent}" stroke-width="2" class="neon-text"/>

      <!-- Main title -->
      <text x="250" y="80" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="28" font-weight="bold" class="neon-text" filter="url(#neon-glow)">${username}</text>

      <!-- Subtitle -->
      <text x="250" y="105" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="12" opacity="0.8">◄ DEVELOPER ►</text>

      <!-- Decorative lines -->
      <line x1="100" y1="115" x2="180" y2="115" stroke="${t.accent}" stroke-width="1" opacity="0.5"/>
      <line x1="320" y1="115" x2="400" y2="115" stroke="${t.accent}" stroke-width="1" opacity="0.5"/>

      <!-- Stats row -->
      <g transform="translate(0, 140)">
        <text x="100" y="0" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="10" class="neon-text">◈ FULL STACK</text>
        <text x="250" y="0" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="10" class="neon-text">◉ OPEN SOURCE</text>
        <text x="400" y="0" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="10" class="neon-text">◐ CREATIVE</text>
      </g>

      <!-- Binary decoration -->
      <text x="45" y="100" fill="${t.accent}" font-family="monospace" font-size="6" opacity="0.2">10</text>
      <text x="450" y="100" fill="${t.accent}" font-family="monospace" font-size="6" opacity="0.2">01</text>
    </svg>`;
    }
}