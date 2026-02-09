import Widget from '/js/core/Widget.js';

export default class CommitHighwayWidget extends Widget {
    generate(t, data = {}) {
        const { width, height } = this.config;
        
        const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
        const commits = [12, 23, 18, 34, 28, 15, 20];
        
        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes road-move {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 100; }
        }
        @keyframes car-drive {
          0% { offset-distance: 0%; }
          100% { offset-distance: 100%; }
        }
        @keyframes road-glow {
          0%, 100% { filter: drop-shadow(0 0 2px ${t.accent}); }
          50% { filter: drop-shadow(0 0 10px ${t.accent}); }
        }
        .road-line {
          stroke-dasharray: 20 10;
          animation: road-move 2s linear infinite;
        }
        .commit-car {
          animation: car-drive 3s ease-in-out infinite;
        }
        .road-surface {
          animation: road-glow 2s ease-in-out infinite;
        }
        .energy-boost .road-line {
          animation-duration: 0.5s;
        }
        .energy-boost .commit-car {
          animation-duration: 0.8s;
        }
      </style>

      <defs>
        <linearGradient id="road-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2d2d2d"/>
          <stop offset="100%" stop-color="#1a1a1a"/>
        </linearGradient>

        <linearGradient id="horizon-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff6b35" stop-opacity="0.5"/>
          <stop offset="50%" stop-color="#f7931e" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="${t.bg}"/>
        </linearGradient>

        <marker id="car-marker" markerWidth="20" markerHeight="10" refX="10" refY="5" orient="auto">
          <rect x="0" y="2" width="12" height="6" rx="2" fill="${t.accent}"/>
          <rect x="2" y="0" width="2" height="2" fill="#ff0000"/>
          <rect x="2" y="8" width="2" height="2" fill="#ff0000"/>
        </marker>
      </defs>

      <!-- Card background -->
      <rect x="20" y="20" width="460" height="160" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <!-- Sky/Horizon -->
      <rect x="20" y="20" width="460" height="60" fill="url(#horizon-grad)"/>

      <!-- Road -->
      <path d="M50 80 L450 80 L400 170 L100 170 Z" fill="url(#road-grad)" class="road-surface"/>
      
      <!-- Road center line -->
      <line x1="250" y1="80" x2="250" y2="170" stroke="#ffff00" stroke-width="2" class="road-line" opacity="0.7"/>

      <!-- Road edges -->
      <line x1="50" y1="80" x2="100" y2="170" stroke="${t.accent}" stroke-width="2"/>
      <line x1="450" y1="80" x2="400" y2="170" stroke="${t.accent}" stroke-width="2"/>

      <!-- Week markers on road -->
      ${days.map((day, i) => {
        const x = 80 + i * 55;
        const y = 140;
        const size = 15 + commits[i];
        return `
          <g transform="translate(${x}, ${y})">
            <circle cx="0" cy="0" r="${size/2}" fill="${t.accent}" opacity="0.3" stroke="${t.accent}" stroke-width="1"/>
            <text x="0" y="4" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="10" font-weight="bold">${commits[i]}</text>
            <text x="0" y="${size/2 + 15}" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="8">${day}</text>
          </g>
        `;
      }).join('')}

      <!-- Moving commit indicators (cars) -->
      <g opacity="0.8">
        <circle r="4" fill="${t.accent}" filter="drop-shadow(0 0 5px ${t.accent})">
          <animateMotion path="M50 85 L450 85" dur="2s" repeatCount="indefinite"/>
        </circle>
        
        <circle r="3" fill="#00ffff" filter="drop-shadow(0 0 5px #00ffff)">
          <animateMotion path="M100 150 L400 150" dur="3s" repeatCount="indefinite" begin="0.5s"/>
        </circle>
        
        <circle r="5" fill="#ff00ff" filter="drop-shadow(0 0 5px #ff00ff)">
          <animateMotion path="M80 120 L420 120" dur="2.5s" repeatCount="indefinite" begin="1s"/>
        </circle>
      </g>

      <!-- Header -->
      <text x="250" y="45" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="14" font-weight="bold">COMMIT HIGHWAY</text>

      <!-- Total stats -->
      <text x="450" y="165" text-anchor="end" fill="${t.accent}" font-family="monospace" font-size="10">TOTAL: ${commits.reduce((a,b) => a+b, 0)}</text>
    </svg>`;
    }
}