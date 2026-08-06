import Widget from '/js/core/Widget.js';

export default class CodeHelixWidget extends Widget {
    generate(t, data = {}) {
        const width = this.config.width || 500;
        const height = this.config.height || 200;
        const strandCount = 16;
        const spacing = (height - 40) / strandCount;

        let strandsHTML = '';
        for (let i = 0; i < strandCount; i++) {
            const y = i * spacing + 25;
            const delay = i * 0.1;
            const symboll = i % 2 === 0 ? '{' : '/>';
            const symbolr = i % 2 === 0 ? '}' : '<';

            strandsHTML += `
        <g class="strand" style="animation-delay: -${delay}s">
          <circle cx="130" cy="${y}" r="3.5" fill="${t.accent}" class="node-l"/>
          <text x="115" y="${y + 3}" fill="${t.text}" font-family="monospace" font-size="9" text-anchor="end" opacity="0.7">${symboll}</text>

          <circle cx="370" cy="${y}" r="3.5" fill="${t.secondary || t.accent}" class="node-r"/>
          <text x="385" y="${y + 3}" fill="${t.text}" font-family="monospace" font-size="9" text-anchor="start" opacity="0.7">${symbolr}</text>

          <line x1="130" y1="${y}" x2="370" y2="${y}" stroke="${t.border}" stroke-width="0.8" opacity="0.3" class="connector"/>
        </g>`;
        }

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes helix-move {
          0% { transform: translateX(0) scaleX(1); opacity: 1; }
          50% { transform: translateX(30px) scaleX(0.5); opacity: 0.6; }
          100% { transform: translateX(0) scaleX(1); opacity: 1; }
        }
        @keyframes helix-move-inv {
          0% { transform: translateX(0) scaleX(1); opacity: 0.6; }
          50% { transform: translateX(-30px) scaleX(0.5); opacity: 1; }
          100% { transform: translateX(0) scaleX(1); opacity: 0.6; }
        }

        .strand .node-l { animation: helix-move 3s ease-in-out infinite alternate; }
        .strand .node-r { animation: helix-move-inv 3s ease-in-out infinite alternate; }
        
        .energy-boost .strand .node-l, 
        .energy-boost .strand .node-r { animation-duration: 0.5s !important; }
      </style>

      <rect x="10" y="10" width="480" height="180" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <line x1="250" y1="25" x2="250" y2="${height - 25}" stroke="${t.border}" stroke-width="1" stroke-dasharray="2 2" opacity="0.2"/>

      <g>${strandsHTML}</g>
      
      <text x="250" y="${height - 8}" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="9" letter-spacing="3">CODE_DNA_SEQUENCE</text>

    </svg>`;
    }
}