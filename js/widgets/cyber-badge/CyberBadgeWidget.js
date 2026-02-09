import Widget from '/js/core/Widget.js';

export default class CyberBadgeWidget extends Widget {
    generate(t, data = {}) {
        const { width, height } = this.config;
        
        const badges = [
            { name: 'TOP CONTRIBUTOR', level: 'GOLD', color: '#ffd700', icon: '★' },
            { name: 'STREAK MASTER', level: 'PLATINUM', color: '#e5e4e2', icon: '◆' },
            { name: 'CODE NINJA', level: 'ELITE', color: '#00ffff', icon: '◈' },
            { name: 'BUG HUNTER', level: 'SILVER', color: '#c0c0c0', icon: '◉' }
        ];

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes badge-shine {
          0% { transform: translateX(-100%) rotate(45deg); }
          100% { transform: translateX(200%) rotate(45deg); }
        }
        @keyframes badge-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes border-rotate {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 100; }
        }
        .badge-container {
          animation: badge-float 3s ease-in-out infinite;
        }
        .badge-container:nth-child(2) { animation-delay: 0.3s; }
        .badge-container:nth-child(3) { animation-delay: 0.6s; }
        .badge-container:nth-child(4) { animation-delay: 0.9s; }
        .shine {
          animation: badge-shine 3s ease-in-out infinite;
        }
        .rotating-border {
          stroke-dasharray: 5 5;
          animation: border-rotate 4s linear infinite;
        }
        .energy-boost .badge-container {
          animation-duration: 1s;
        }
        .energy-boost .rotating-border {
          animation-duration: 1s;
        }
      </style>

      <defs>
        <linearGradient id="badge-shine-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="white" stop-opacity="0"/>
          <stop offset="50%" stop-color="white" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="white" stop-opacity="0"/>
        </linearGradient>

        <linearGradient id="hex-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="${t.accent}" stop-opacity="0.1"/>
        </linearGradient>

        <filter id="badge-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <!-- Card background -->
      <rect x="20" y="20" width="460" height="160" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <!-- Header -->
      <text x="250" y="45" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="12" font-weight="bold">◊ ACHIEVEMENT BADGES ◊</text>

      <!-- Badge grid -->
      <g transform="translate(45, 65)">
        ${badges.map((badge, i) => {
            const x = i * 108;
            
            return `
              <g class="badge-container" transform="translate(${x}, 0)">
                <!-- Badge hexagon shape -->
                <path d="M50 0 L95 25 L95 75 L50 100 L5 75 L5 25 Z" fill="${t.bg}" stroke="${badge.color}" stroke-width="2" filter="url(#badge-glow)" class="rotating-border"/>
                
                <!-- Inner hexagon -->
                <path d="M50 10 L85 30 L85 70 L50 90 L15 70 L15 30 Z" fill="url(#hex-grad)" stroke="${badge.color}" stroke-width="1" opacity="0.5"/>
                
                <!-- Icon -->
                <text x="50" y="50" text-anchor="middle" fill="${badge.color}" font-family="monospace" font-size="24" font-weight="bold">${badge.icon}</text>
                
                <!-- Shine effect -->
                <rect x="5" y="25" width="20" height="50" fill="url(#badge-shine-grad)" opacity="0.3" class="shine"/>
                
                <!-- Badge name -->
                <text x="50" y="115" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="7" font-weight="bold">${badge.name}</text>
                
                <!-- Level -->
                <text x="50" y="125" text-anchor="middle" fill="${badge.color}" font-family="monospace" font-size="8">${badge.level}</text>
              </g>
            `;
        }).join('')}
      </g>

      <!-- Decorative binary code -->
      <text x="45" y="155" fill="${t.accent}" font-family="monospace" font-size="6" opacity="0.3">ACHIEVEMENT_UNLOCKED_00101010</text>
      <text x="330" y="155" fill="${t.accent}" font-family="monospace" font-size="6" opacity="0.3">RARE_BADGE_COLLECTED</text>
    </svg>`;
    }
}