import Widget from '/js/core/Widget.js';

export default class CyberClockWidget extends Widget {
    generate(t, data = {}) {
        const { width, height } = this.config;
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes digit-flicker {
          0%, 100% { opacity: 1; filter: drop-shadow(0 0 5px ${t.accent}); }
          5% { opacity: 0.9; }
          10% { opacity: 1; }
          50% { opacity: 1; filter: drop-shadow(0 0 10px ${t.accent}); }
          52% { opacity: 0.8; }
          54% { opacity: 1; }
        }
        @keyframes second-tick {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 100; }
        }
        @keyframes colon-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .clock-digit {
          animation: digit-flicker 4s infinite;
        }
        .colon {
          animation: colon-pulse 1s step-end infinite;
        }
        .clock-ring {
          animation: second-tick 1s linear infinite;
        }
        .energy-boost .clock-digit {
          animation-duration: 1s;
        }
        .energy-boost .colon {
          animation-duration: 0.3s;
        }
      </style>

      <defs>
        <linearGradient id="clock-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${t.accent}"/>
          <stop offset="50%" stop-color="${t.secondary || t.accent}"/>
          <stop offset="100%" stop-color="${t.accent}"/>
        </linearGradient>

        <linearGradient id="glass-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="white" stop-opacity="0.1"/>
          <stop offset="50%" stop-color="white" stop-opacity="0"/>
          <stop offset="100%" stop-color="white" stop-opacity="0.05"/>
        </linearGradient>

        <filter id="clock-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        <filter id="digit-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <!-- Card background -->
      <rect x="20" y="20" width="460" height="160" rx="15" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <!-- Outer decorative ring -->
      <circle cx="250" cy="100" r="70" fill="none" stroke="url(#clock-grad)" stroke-width="2" opacity="0.5" stroke-dasharray="10 5" class="clock-ring"/>

      <!-- Inner ring with ticks -->
      <circle cx="250" cy="100" r="60" fill="none" stroke="${t.accent}" stroke-width="1" opacity="0.3"/>

      <!-- Clock ticks -->
      ${Array.from({length: 12}, (_, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x1 = 250 + 55 * Math.cos(angle);
        const y1 = 100 + 55 * Math.sin(angle);
        const x2 = 250 + 60 * Math.cos(angle);
        const y2 = 100 + 60 * Math.sin(angle);
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${t.accent}" stroke-width="2"/>`;
      }).join('')}

      <!-- Digital display background -->
      <rect x="150" y="75" width="200" height="50" rx="5" fill="${t.bg}" stroke="${t.accent}" stroke-width="1" filter="url(#clock-glow)"/>
      
      <!-- Glass overlay -->
      <rect x="150" y="75" width="200" height="25" rx="5" fill="url(#glass-grad)"/>

      <!-- Hours -->
      <text x="185" y="108" fill="${t.accent}" font-family="monospace" font-size="32" font-weight="bold" 
            class="clock-digit" filter="url(#digit-glow)" style="animation-delay: 0s">${hours}</text>

      <!-- Colon 1 -->
      <text x="225" y="108" fill="${t.accent}" font-family="monospace" font-size="32" class="colon">:</text>

      <!-- Minutes -->
      <text x="245" y="108" fill="${t.accent}" font-family="monospace" font-size="32" font-weight="bold" 
            class="clock-digit" filter="url(#digit-glow)" style="animation-delay: 0.2s">${minutes}</text>

      <!-- Colon 2 -->
      <text x="285" y="108" fill="${t.accent}" font-family="monospace" font-size="32" class="colon">:</text>

      <!-- Seconds -->
      <text x="305" y="108" fill="${t.accent}" font-family="monospace" font-size="24" font-weight="bold" 
            class="clock-digit" filter="url(#digit-glow)" style="animation-delay: 0.4s">${seconds}</text>

      <!-- Date display -->
      <text x="250" y="145" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="10" opacity="0.8">${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</text>

      <!-- Corner decorations -->
      <path d="M30 30 L50 30 M30 30 L30 50" stroke="${t.accent}" stroke-width="2"/>
      <path d="M470 30 L450 30 M470 30 L470 50" stroke="${t.accent}" stroke-width="2"/>
      <path d="M30 170 L50 170 M30 170 L30 150" stroke="${t.accent}" stroke-width="2"/>
      <path d="M470 170 L450 170 M470 170 L470 150" stroke="${t.accent}" stroke-width="2"/>

      <!-- Status indicators -->
      <text x="40" y="165" fill="${t.accent}" font-family="monospace" font-size="8">SYNC</text>
      <circle cx="70" cy="162" r="3" fill="#00ff00">
        <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>
      </circle>
    </svg>`;
    }
}