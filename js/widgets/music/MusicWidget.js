import Widget from '/js/core/Widget.js';

export default class MusicWidget extends Widget {
    generate(t, data = {}) {
        const width = this.config.width || 500;
        const height = this.config.height || 200;
        
        const bars = 24;
        let visualizerBars = '';
        for (let i = 0; i < bars; i++) {
            const barHeight = 8 + Math.sin(i * 0.4) * 25 + Math.random() * 15;
            const x = 280 + i * 8;
            const barWidth = 5;
            const y = 140 - barHeight;
            visualizerBars += `
                <rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" 
                      rx="1" fill="${t.accent}" opacity="${0.5 + Math.random() * 0.5}">
                  <animate attributeName="height" values="${barHeight};${barHeight * 0.6};${barHeight}" dur="0.6s" repeatCount="indefinite" begin="${i * 0.03}s"/>
                  <animate attributeName="y" values="${y};${140 - barHeight * 0.6};${y}" dur="0.6s" repeatCount="indefinite" begin="${i * 0.03}s"/>
                </rect>`;
        }

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes album-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes now-playing-pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        .album-art {
          animation: album-spin 10s linear infinite;
          transform-origin: center;
        }
        .now-playing {
          animation: now-playing-pulse 2s ease-in-out infinite;
        }
        .energy-boost .album-art {
          animation-duration: 3s;
        }
      </style>

      <defs>
        <linearGradient id="music-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${t.accent}"/>
          <stop offset="100%" stop-color="${t.secondary || t.accent}"/>
        </linearGradient>

        <linearGradient id="vinyl-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1a1a1a"/>
          <stop offset="100%" stop-color="#333"/>
        </linearGradient>

        <filter id="music-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <rect x="10" y="10" width="480" height="180" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <g transform="translate(70, 100)">
        <circle cx="0" cy="0" r="42" fill="url(#vinyl-grad)" stroke="${t.accent}" stroke-width="2" class="album-art" filter="url(#music-glow)"/>
        <circle cx="0" cy="0" r="35" fill="none" stroke="#444" stroke-width="0.5"/>
        <circle cx="0" cy="0" r="28" fill="none" stroke="#444" stroke-width="0.5"/>
        <circle cx="0" cy="0" r="21" fill="none" stroke="#444" stroke-width="0.5"/>
        
        <circle cx="0" cy="0" r="13" fill="${t.accent}" opacity="0.8" class="album-art"/>
        <circle cx="0" cy="0" r="4" fill="${t.bg}"/>
        
        <path d="M32 -32 L44 -44 L52 -36" stroke="#888" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <circle cx="52" cy="-36" r="3.5" fill="#666"/>
      </g>

      <g transform="translate(140, 55)">
        <text x="0" y="0" fill="${t.accent}" font-family="monospace" font-size="7">NOW PLAYING</text>
        <text x="0" y="18" fill="${t.text}" font-family="monospace" font-size="12" font-weight="bold">Synthwave Dreams</text>
        <text x="0" y="34" fill="${t.text}" font-family="monospace" font-size="9" opacity="0.7">Code & Chill</text>
        
        <rect x="0" y="42" width="120" height="3" rx="1.5" fill="${t.bg}" stroke="${t.border}" stroke-width="0.5"/>
        <rect x="0" y="42" width="72" height="3" rx="1.5" fill="url(#music-grad)" class="now-playing"/>
        
        <text x="0" y="58" fill="${t.accent}" font-family="monospace" font-size="7">2:34 / 4:20</text>
      </g>

      <g transform="translate(145, 145)">
        <rect x="0" y="0" width="20" height="12" rx="2" fill="${t.bg}" stroke="${t.accent}" stroke-width="0.5"/>
        <text x="10" y="9" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="7">◀◀</text>
        
        <rect x="26" y="-2" width="24" height="16" rx="2" fill="${t.accent}"/>
        <text x="38" y="10" text-anchor="middle" fill="${t.bg}" font-family="monospace" font-size="9">▶</text>
        
        <rect x="54" y="0" width="20" height="12" rx="2" fill="${t.bg}" stroke="${t.accent}" stroke-width="0.5"/>
        <text x="64" y="9" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="7">▶▶</text>
      </g>

      <g>
        ${visualizerBars}
      </g>

      <g transform="translate(445, 165)">
        <text x="0" y="8" fill="${t.accent}" font-family="monospace" font-size="9">♪</text>
        <rect x="14" y="2" width="25" height="5" rx="1" fill="${t.bg}" stroke="${t.border}" stroke-width="0.5"/>
        <rect x="14" y="2" width="20" height="5" rx="1" fill="${t.accent}"/>
      </g>
    </svg>`;
    }
}