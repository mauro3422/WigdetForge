import Widget from '/js/core/Widget.js';

export default class CyberIdWidget extends Widget {
    generate(t, data = {}) {
        const { width, height } = this.config;
        const username = (data.username || 'USER').toUpperCase();
        const id = Math.random().toString(36).substring(2, 10).toUpperCase();
        const date = new Date().toISOString().split('T')[0];

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes id-scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
        @keyframes id-pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes barcode-slide {
          0% { background-position: 0 0; }
          100% { background-position: 20px 0; }
        }
        .scan-line {
          animation: id-scan 3s linear infinite;
        }
        .status-dot {
          animation: id-pulse 2s ease-in-out infinite;
        }
        .energy-boost .scan-line {
          animation-duration: 1s;
        }
        .energy-boost .status-dot {
          animation-duration: 0.5s;
        }
      </style>

      <defs>
        <linearGradient id="id-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="${t.secondary || t.accent}" stop-opacity="0.4"/>
        </linearGradient>

        <linearGradient id="scan-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0"/>
          <stop offset="50%" stop-color="${t.accent}" stop-opacity="0.6"/>
          <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
        </linearGradient>

        <pattern id="hex-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M10 0 L20 5 L20 15 L10 20 L0 15 L0 5 Z" fill="none" stroke="${t.accent}" stroke-width="0.3" opacity="0.2"/>
        </pattern>

        <filter id="id-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        <clipPath id="card-clip">
          <rect x="25" y="25" width="450" height="150" rx="10"/>
        </clipPath>
      </defs>

      <!-- Card background -->
      <rect x="20" y="20" width="460" height="160" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>
      <rect x="20" y="20" width="460" height="160" rx="10" fill="url(#hex-pattern)"/>

      <!-- Accent bars -->
      <rect x="20" y="20" width="10" height="160" fill="${t.accent}" opacity="0.8"/>
      <rect x="470" y="20" width="10" height="160" fill="${t.accent}" opacity="0.8"/>

      <!-- Photo placeholder -->
      <g transform="translate(45, 50)">
        <rect x="0" y="0" width="80" height="100" rx="5" fill="${t.bg}" stroke="${t.accent}" stroke-width="2"/>
        
        <!-- Avatar icon -->
        <circle cx="40" cy="35" r="20" fill="${t.accent}" opacity="0.3"/>
        <path d="M40 25 Q45 25 45 30 Q45 35 40 35 Q35 35 35 30 Q35 25 40 25" fill="${t.text}"/>
        <path d="M25 60 Q40 45 55 60 V75 H25 Z" fill="${t.text}"/>
        
        <!-- Corner brackets -->
        <path d="M5 5 L15 5 M5 5 L5 15" stroke="${t.accent}" stroke-width="2"/>
        <path d="M75 5 L65 5 M75 5 L75 15" stroke="${t.accent}" stroke-width="2"/>
        <path d="M5 95 L15 95 M5 95 L5 85" stroke="${t.accent}" stroke-width="2"/>
        <path d="M75 95 L65 95 M75 95 L75 85" stroke="${t.accent}" stroke-width="2"/>
      </g>

      <!-- ID Info -->
      <g transform="translate(140, 55)">
        <text x="0" y="0" fill="${t.accent}" font-family="monospace" font-size="8">IDENTITY_CARD_V3.0</text>
        
        <text x="0" y="25" fill="${t.text}" font-family="monospace" font-size="18" font-weight="bold" filter="url(#id-glow)">${username}</text>
        
        <text x="0" y="45" fill="${t.text}" font-family="monospace" font-size="10" opacity="0.7">FULL STACK DEVELOPER</text>
        
        <!-- ID Number -->
        <g transform="translate(0, 60)">
          <text x="0" y="0" fill="${t.accent}" font-family="monospace" font-size="8">ID_NUMBER</text>
          <text x="0" y="15" fill="${t.text}" font-family="monospace" font-size="10" letter-spacing="2">${id}</text>
        </g>
        
        <!-- Issue date -->
        <g transform="translate(150, 60)">
          <text x="0" y="0" fill="${t.accent}" font-family="monospace" font-size="8">ISSUED</text>
          <text x="0" y="15" fill="${t.text}" font-family="monospace" font-size="10">${date}</text>
        </g>
      </g>

      <!-- Status indicators -->
      <g transform="translate(400, 55)">
        <text x="0" y="0" fill="${t.accent}" font-family="monospace" font-size="8">STATUS</text>
        
        <circle cx="10" cy="15" r="5" fill="#00ff00" class="status-dot"/>
        
        <text x="22" y="19" fill="#00ff00" font-family="monospace" font-size="9">ACTIVE</text>
      </g>

      <!-- Barcode -->
      <g transform="translate(140, 130)">
        ${Array.from({length: 25}, (_, i) => {
          const w = 2 + (i % 4);
          const x = i * 10;
          return `<rect x="${x}" y="0" width="${w}" height="25" fill="${t.text}" opacity="0.8"/>`;
        }).join('')}
        
        <text x="0" y="35" fill="${t.text}" font-family="monospace" font-size="8" letter-spacing="3">${id.substring(0, 8)}</text>
      </g>

      <!-- Scan line effect -->
      <g clip-path="url(#card-clip)">
        <rect x="25" y="25" width="450" height="20" fill="url(#scan-grad)" class="scan-line"/>
      </g>

      <!-- Security features -->
      <text x="450" y="165" text-anchor="end" fill="${t.accent}" font-family="monospace" font-size="7" opacity="0.5">SECURE // ENCRYPTED</text>
    </svg>`;
    }
}