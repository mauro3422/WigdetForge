import Widget from '/js/core/Widget.js';

export default class NeuralLangWidget extends Widget {
    generate(t, data = {}) {
        const width = this.config.width || 500;
        const height = this.config.height || 200;
        
        const languages = [
            { name: 'Python', value: 95, x: 100, y: 75 },
            { name: 'JavaScript', value: 90, x: 220, y: 55 },
            { name: 'TypeScript', value: 85, x: 340, y: 75 },
            { name: 'Rust', value: 75, x: 160, y: 125 },
            { name: 'Go', value: 70, x: 280, y: 125 }
        ];

        const connections = [
            [0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4]
        ];

        let connectionsHTML = '';
        connections.forEach(([from, to]) => {
            const start = languages[from];
            const end = languages[to];
            connectionsHTML += `
              <line x1="${start.x}" y1="${start.y}" x2="${end.x}" y2="${end.y}" 
                      stroke="url(#neural-grad)" stroke-width="1.5" 
                      class="neural-connection" opacity="0.6"/>`;
        });

        let nodesHTML = '';
        languages.forEach((lang, i) => {
          nodesHTML += `
            <g class="neural-node" transform="translate(${lang.x}, ${lang.y})" style="animation-delay: ${i * 0.2}s">
              <circle cx="0" cy="0" r="${lang.value/3 + 4}" fill="none" stroke="${t.accent}" stroke-width="1" opacity="0.3" filter="url(#neural-glow)"/>
              <circle cx="0" cy="0" r="${lang.value/3}" fill="${t.bg}" stroke="${t.accent}" stroke-width="2" filter="url(#neural-glow)"/>
              <text x="0" y="3" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="7" font-weight="bold">${lang.name.substring(0, 3).toUpperCase()}</text>
              <text x="0" y="${lang.value/3 + 12}" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="7">${lang.value}%</text>
            </g>`;
        });

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes node-pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        @keyframes connection-flow {
          0% { stroke-dashoffset: 100; }
          100% { stroke-dashoffset: 0; }
        }
        .neural-node {
          animation: node-pulse 2s ease-in-out infinite;
        }
        .neural-connection {
          stroke-dasharray: 5 5;
          animation: connection-flow 3s linear infinite;
        }
        .energy-boost .neural-node {
          animation-duration: 0.5s;
        }
        .energy-boost .neural-connection {
          animation-duration: 1s;
        }
      </style>

      <defs>
        <linearGradient id="neural-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.2"/>
          <stop offset="50%" stop-color="${t.accent}" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="${t.accent}" stop-opacity="0.2"/>
        </linearGradient>

        <filter id="neural-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <rect x="10" y="10" width="480" height="180" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <text x="250" y="32" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="9">NEURAL_LANGUAGE_NETWORK</text>

      <g>
        ${connectionsHTML}
      </g>

      <g>
        ${nodesHTML}
      </g>

      ${connections.slice(0, 4).map(([from, to], i) => {
        const start = languages[from];
        const end = languages[to];
        const midX = (start.x + end.x) / 2;
        const midY = (start.y + end.y) / 2;
        return `
          <circle cx="${midX}" cy="${midY}" r="2.5" fill="${t.accent}" opacity="0">
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="${i * 0.5}s"/>
          </circle>
        `;
      }).join('')}

      <g transform="translate(380, 160)">
        <text x="0" y="0" fill="${t.text}" font-family="monospace" font-size="7" opacity="0.7">◈ PROFICIENCY</text>
        <text x="0" y="12" fill="${t.accent}" font-family="monospace" font-size="7" opacity="0.7">◉ CONNECTIONS</text>
      </g>
    </svg>`;
    }
}