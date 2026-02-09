import Widget from '/js/core/Widget.js';

export default class GlitchRepoWidget extends Widget {
    generate(t, data = {}) {
        const width = this.config.width || 500;
        const height = this.config.height || 200;
        const repoName = (data.repoName || 'awesome-project').substring(0, 20);
        const stars = data.stars || '1.2k';
        const forks = data.forks || '340';

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes glitch-shift {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-1px, 1px); }
          40% { transform: translate(-1px, -1px); }
          60% { transform: translate(1px, 1px); }
          80% { transform: translate(1px, -1px); }
        }
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
        .glitch-card {
          animation: glitch-shift 0.5s infinite;
        }
        .scan-bar {
          animation: scanline 3s linear infinite;
          fill: url(#scanline-grad);
          opacity: 0.3;
        }
        .energy-boost .glitch-card {
          animation-duration: 0.1s;
        }
        .energy-boost .scan-bar {
          animation-duration: 1s;
        }
      </style>

      <defs>
        <linearGradient id="scanline-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0"/>
          <stop offset="50%" stop-color="${t.accent}" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
        </linearGradient>
        <filter id="glitch-glow">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <rect x="10" y="10" width="480" height="180" rx="5" fill="${t.card}" stroke="${t.accent}" stroke-width="2" class="glitch-card" filter="url(#glitch-glow)"/>
      
      <path d="M10 30 L30 10 M470 10 L450 30 M10 170 L30 190 M470 190 L450 170" stroke="${t.accent}" stroke-width="2"/>

      <rect x="35" y="45" width="50" height="50" rx="6" fill="${t.bg}" stroke="${t.accent}" stroke-width="1"/>
      <path d="M48 62 H72 M48 70 H68 M48 78 H65" stroke="${t.text}" stroke-width="2" stroke-linecap="round"/>

      <text x="100" y="65" fill="${t.text}" font-family="monospace" font-size="16" font-weight="bold">${repoName}</text>
      <text x="100" y="82" fill="${t.accent}" font-family="monospace" font-size="9">PUBLIC_REPOSITORY</text>

      <g transform="translate(100, 95)">
        <circle cx="0" cy="0" r="6" fill="${t.secondary || t.accent}" opacity="0.3"/>
        <text x="12" y="4" fill="${t.text}" font-family="monospace" font-size="11">★ ${stars}</text>
        
        <circle cx="90" cy="0" r="6" fill="${t.secondary || t.accent}" opacity="0.3"/>
        <text x="102" y="4" fill="${t.text}" font-family="monospace" font-size="11">⑂ ${forks}</text>
      </g>

      <g transform="translate(35, 120)">
        <rect x="0" y="0" width="70" height="18" rx="2" fill="${t.bg}" stroke="${t.border}" stroke-width="1"/>
        <rect x="4" y="5" width="8" height="8" rx="4" fill="#f1e05a"/>
        <text x="16" y="12" fill="${t.text}" font-family="monospace" font-size="8">JavaScript</text>
      </g>

      <text x="320" y="170" fill="${t.accent}" font-family="monospace" font-size="7" opacity="0.4">01010010 01000101 01010000 01001111</text>

      <rect x="10" y="10" width="480" height="8" class="scan-bar"/>
    </svg>`;
    }
}