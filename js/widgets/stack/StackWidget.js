import Widget from '/js/core/Widget.js';

export default class StackWidget extends Widget {
    generate(t, data = {}) {
        const { width, height } = this.config;
        
        const techStack = [
            { name: 'React', level: 95, icon: '⚛' },
            { name: 'Node.js', level: 90, icon: '◉' },
            { name: 'TypeScript', level: 88, icon: '◈' },
            { name: 'Python', level: 85, icon: '◐' },
            { name: 'Docker', level: 80, icon: '◑' },
            { name: 'AWS', level: 75, icon: '☁' }
        ];

        const stackHeight = 100;
        const stackWidth = 40;
        const startX = 60;
        const startY = 140;

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes stack-glow {
          0%, 100% { filter: drop-shadow(0 0 2px ${t.accent}); }
          50% { filter: drop-shadow(0 0 8px ${t.accent}); }
        }
        @keyframes level-pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        .stack-block {
          animation: stack-glow 2s ease-in-out infinite;
        }
        .stack-block:nth-child(2n) {
          animation-delay: 0.2s;
        }
        .stack-block:nth-child(3n) {
          animation-delay: 0.4s;
        }
        .level-indicator {
          animation: level-pulse 1.5s ease-in-out infinite;
        }
        .energy-boost .stack-block {
          animation-duration: 0.5s;
        }
      </style>

      <defs>
        <linearGradient id="stack-grad-${t.accent.replace('#', '')}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.8"/>
          <stop offset="50%" stop-color="${t.accent}" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="${t.accent}" stop-opacity="0.8"/>
        </linearGradient>
        
        <linearGradient id="stack-top-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.6"/>
          <stop offset="100%" stop-color="${t.accent}" stop-opacity="0.2"/>
        </linearGradient>
        
        <filter id="stack-shadow">
          <feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#000" flood-opacity="0.3"/>
        </filter>
      </defs>

      <!-- Card background -->
      <rect x="20" y="20" width="460" height="160" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <!-- Header -->
      <text x="250" y="45" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="14" font-weight="bold">TECH STACK</text>

      <!-- 3D Stack visualization -->
      <g transform="translate(${startX}, ${startY})">
        ${techStack.map((tech, i) => {
            const y = -i * 18;
            const depth = 8;
            const blockWidth = stackWidth + (tech.level / 5);
            
            return `
              <g class="stack-block" transform="translate(0, ${y})">
                <!-- Side/depth -->
                <path d="M0 0 L${depth} -${depth} L${depth + blockWidth} -${depth} L${blockWidth} 0 Z" fill="${t.accent}" opacity="0.5"/>
                
                <!-- Top face -->
                <path d="M0 -15 L${depth} -${depth + 15} L${depth + blockWidth} -${depth + 15} L${blockWidth} -15 Z" fill="url(#stack-top-grad)" stroke="${t.accent}" stroke-width="0.5"/>
                
                <!-- Front face -->
                <rect x="0" y="-15" width="${blockWidth}" height="15" rx="2" fill="url(#stack-grad-${t.accent.replace('#', '')})" stroke="${t.accent}" stroke-width="1"/>
                
                <!-- Tech name -->
                <text x="${blockWidth/2}" y="-4" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="8" font-weight="bold">${tech.name}</text>
              </g>
            `;
        }).join('')}
      </g>

      <!-- Legend/Stats -->
      <g transform="translate(180, 60)">
        ${techStack.map((tech, i) => `
          <g transform="translate(${Math.floor(i/3) * 140}, ${(i%3) * 35})">
            <text x="0" y="0" fill="${t.accent}" font-family="monospace" font-size="10">${tech.icon}</text>
            <text x="20" y="0" fill="${t.text}" font-family="monospace" font-size="10">${tech.name}</text>
            
            <rect x="0" y="8" width="100" height="6" rx="2" fill="${t.bg}" stroke="${t.border}" stroke-width="0.5"/>
            <rect x="0" y="8" width="${tech.level}" height="6" rx="2" fill="${t.accent}" class="level-indicator" style="animation-delay: ${i * 0.1}s"/>
            
            <text x="105" y="14" fill="${t.accent}" font-family="monospace" font-size="8">${tech.level}%</text>
          </g>
        `).join('')}
      </g>

      <!-- Decorative code brackets -->
      <text x="450" y="165" fill="${t.accent}" font-family="monospace" font-size="20" opacity="0.3">{ }</text>
    </svg>`;
    }
}