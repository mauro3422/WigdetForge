import Widget from '/js/core/Widget.js';

export default class HoloIdWidget extends Widget {
    generate(t, data = {}) {
        const { width, height } = this.config;
        const username = (data.username || 'USER').toUpperCase();
        const role = 'FULL STACK DEVELOPER';
        const idCode = Math.random().toString(36).substring(7).toUpperCase();

        const hexBits = Array(12).fill(0).map(() =>
            `<rect x="${300 + Math.random() * 150}" y="${50 + Math.random() * 100}" width="4" height="4" fill="${t.accent}" opacity="${Math.random()}"/>`
        ).join('');

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes blink {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes glitch-text {
          0% { transform: skew(0deg); }
          20% { transform: skew(-10deg); }
          40% { transform: skew(10deg); }
          60% { transform: skew(-5deg); }
          80% { transform: skew(5deg); }
          100% { transform: skew(0deg); }
        }
        
        .scan-line {
          animation: scan 3s linear infinite;
          fill: url(#scan-grad);
          opacity: 0.3;
        }
        
        .id-text {
          font-family: 'Courier New', monospace;
          font-weight: bold;
          letter-spacing: 2px;
          text-shadow: 0 0 5px ${t.accent};
        }
        
        .glitch-layer {
          animation: glitch-text 3s infinite steps(1);
        }

        .energy-boost .scan-line { animation-duration: 1s; opacity: 0.6; }
      </style>

      <defs>
        <linearGradient id="scan-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0"/>
          <stop offset="50%" stop-color="${t.accent}" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
        </linearGradient>
        <clipPath id="card-clip">
          <path d="M20 10 H480 L490 30 V170 L470 190 H20 V10 Z" />
        </clipPath>
      </defs>

      <path d="M20 10 H480 L490 30 V170 L470 190 H20 V10 Z" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>
      <path d="M20 10 H120 M480 10 H380 M490 30 V80 M490 120 V170 M470 190 H370 M20 190 H120 M20 170 V30" stroke="${t.accent}" stroke-width="1" opacity="0.5"/>

      <g transform="translate(40, 45)">
        <rect width="100" height="100" fill="${t.bg}" stroke="${t.accent}" stroke-width="2"/>
        <path d="M20 80 Q50 20 80 80" stroke="${t.text}" stroke-width="2" fill="none"/>
        <circle cx="50" cy="40" r="15" fill="${t.text}" opacity="0.8"/>
        <rect width="100" height="100" fill="${t.accent}" opacity="0.1"/>
      </g>

      <g transform="translate(160, 60)">
        <text x="0" y="0" fill="${t.accent}" font-size="10" font-family="monospace">IDENTITY_VERIFIED_V6.0</text>
        
        <g class="glitch-layer">
          <text x="0" y="30" fill="${t.text}" font-size="28" class="id-text">${username}</text>
        </g>
        
        <rect x="0" y="45" width="200" height="1" fill="${t.border}"/>
        
        <text x="0" y="65" fill="${t.text}" opacity="0.7" font-size="12" font-family="monospace">${role}</text>
        <text x="0" y="85" fill="${t.accent}" opacity="0.8" font-size="10" font-family="monospace">ID: ${idCode}</text>
      </g>

      ${hexBits}

      <g clip-path="url(#card-clip)">
        <rect width="${width}" height="${height}" class="scan-line" />
      </g>
      
      <rect x="15" y="10" width="5" height="20" fill="${t.accent}" />
      <rect x="15" y="170" width="5" height="20" fill="${t.accent}" />

    </svg>`;
    }
}