import Widget from '/js/core/Widget.js';

export default class LangOrbitWidget extends Widget {
    generate(t, data = {}) {
        const width = this.config.width || 500;
        const height = this.config.height || 200;
        const cx = 130;
        const cy = 100;
        const orbitRadius = 55;

        const languages = [
            { name: 'JS', color: '#f1e05a', size: 22 },
            { name: 'TS', color: '#2b7489', size: 18 },
            { name: 'PY', color: '#3572A5', size: 20 },
            { name: 'GO', color: '#00ADD8', size: 16 },
            { name: 'RS', color: '#dea584', size: 14 }
        ];

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes counter-orbit {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes pulse-center {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        .orbit-ring {
          transform-origin: ${cx}px ${cy}px;
          animation: orbit 20s linear infinite;
        }
        .orbit-ring-reverse {
          transform-origin: ${cx}px ${cy}px;
          animation: counter-orbit 25s linear infinite;
        }
        .orbit-item {
          animation: counter-orbit 20s linear infinite;
        }
        .orbit-ring-reverse .orbit-item {
          animation: orbit 25s linear infinite;
        }
        .center-core {
          animation: pulse-center 2s ease-in-out infinite;
          transform-origin: center;
        }
        .energy-boost .orbit-ring,
        .energy-boost .orbit-ring-reverse {
          animation-duration: 5s;
        }
      </style>

      <defs>
        <linearGradient id="orbit-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="${t.secondary || t.accent}" stop-opacity="0.2"/>
        </linearGradient>

        <filter id="orbit-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <rect x="10" y="10" width="480" height="180" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <g>
        <circle cx="${cx}" cy="${cy}" r="${orbitRadius}" fill="none" stroke="${t.border}" stroke-width="1" stroke-dasharray="5 5" opacity="0.3"/>

        <circle cx="${cx}" cy="${cy}" r="${orbitRadius * 0.6}" fill="none" stroke="${t.border}" stroke-width="1" stroke-dasharray="3 3" opacity="0.3"/>

        <circle cx="${cx}" cy="${cy}" r="20" fill="${t.bg}" stroke="${t.accent}" stroke-width="2" class="center-core" filter="url(#orbit-glow)"/>
        <text x="${cx}" y="${cy + 3}" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="8">CODE</text>

        <g class="orbit-ring">
          ${languages.slice(0, 3).map((lang, i) => {
            const angle = (i * 120) * (Math.PI / 180);
            const x = cx + orbitRadius * Math.cos(angle);
            const y = cy + orbitRadius * Math.sin(angle);
            return `
              <g class="orbit-item">
                <circle cx="${x}" cy="${y}" r="${lang.size/2}" fill="${t.bg}" stroke="${lang.color}" stroke-width="2" filter="url(#orbit-glow)"/>
                <text x="${x}" y="${y + 3}" text-anchor="middle" fill="${lang.color}" font-family="monospace" font-size="${lang.size/2}">${lang.name}</text>
              </g>
            `;
          }).join('')}
        </g>

        <g class="orbit-ring-reverse">
          ${languages.slice(3).map((lang, i) => {
            const angle = (i * 180 + 90) * (Math.PI / 180);
            const r = orbitRadius * 0.6;
            const x = cx + r * Math.cos(angle);
            const y = cy + r * Math.sin(angle);
            return `
              <g class="orbit-item">
                <circle cx="${x}" cy="${y}" r="${lang.size/2}" fill="${t.bg}" stroke="${lang.color}" stroke-width="2"/>
                <text x="${x}" y="${y + 3}" text-anchor="middle" fill="${lang.color}" font-family="monospace" font-size="${lang.size/2}">${lang.name}</text>
              </g>
            `;
          }).join('')}
        </g>
      </g>

      <g transform="translate(270, 45)">
        <text x="0" y="0" fill="${t.text}" font-family="monospace" font-size="11" font-weight="bold">LANGUAGE ORBIT</text>
        
        ${languages.map((lang, i) => `
          <g transform="translate(0, ${22 + i * 20})">
            <circle cx="6" cy="0" r="5" fill="${lang.color}" opacity="0.8"/>
            <text x="20" y="3" fill="${t.text}" font-family="monospace" font-size="9">${lang.name === 'JS' ? 'JavaScript' : lang.name === 'TS' ? 'TypeScript' : lang.name === 'PY' ? 'Python' : lang.name === 'GO' ? 'Go' : 'Rust'}</text>
          </g>
        `).join('')}
      </g>

      ${Array.from({length: 6}, (_, i) => {
        const angle = (i * 60) * (Math.PI / 180);
        const r = orbitRadius + 20;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        return `<circle cx="${x}" cy="${y}" r="1.5" fill="${t.accent}" opacity="0.4">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="${2 + i * 0.3}s" repeatCount="indefinite"/>
        </circle>`;
      }).join('')}
    </svg>`;
    }
}