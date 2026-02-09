import Widget from '/js/core/Widget.js';

export default class StreakWidget extends Widget {
    generate(t, data = {}) {
        const width = this.config.width || 500;
        const height = this.config.height || 200;
        const streak = data.streak || 42;
        const total = data.total || 1337;

        const weeks = 16;
        const days = 7;
        const cellSize = 10;
        const gap = 2;
        const startX = 220;
        const startY = 50;

        let gridCells = '';
        for (let w = 0; w < weeks; w++) {
            for (let d = 0; d < days; d++) {
                const x = startX + w * (cellSize + gap);
                const y = startY + d * (cellSize + gap);
                const intensity = Math.random();
                const opacity = intensity > 0.7 ? 1 : intensity > 0.4 ? 0.6 : 0.2;
                gridCells += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="2" fill="${t.accent}" opacity="${opacity}"/>`;
            }
        }

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes flame {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.15); }
        }
        .flame-icon {
          animation: flame 0.6s ease-in-out infinite;
          transform-origin: center bottom;
        }
        .energy-boost .flame-icon {
          animation-duration: 0.2s;
        }
      </style>

      <defs>
        <linearGradient id="fire-grad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#ff6b35"/>
          <stop offset="50%" stop-color="#f7931e"/>
          <stop offset="100%" stop-color="#ffd700"/>
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <rect x="10" y="10" width="480" height="180" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <g transform="translate(60, 100)" class="flame-icon" filter="url(#glow)">
        <path d="M0 50 Q-8 25 0 0 Q15 15 15 40 Q15 55 8 65 Q4 58 0 50" fill="url(#fire-grad)"/>
        <path d="M4 48 Q0 35 4 22 Q10 30 10 42 Q10 52 6 56" fill="#ff4500" opacity="0.7"/>
      </g>

      <text x="130" y="90" fill="${t.text}" font-family="monospace" font-size="42" font-weight="bold">${streak}</text>
      <text x="130" y="110" fill="${t.accent}" font-family="monospace" font-size="11">DAY STREAK</text>

      <text x="130" y="140" fill="${t.text}" font-family="monospace" font-size="12" opacity="0.8">Total: ${total}</text>

      <g transform="translate(0, 10)">
        <text x="220" y="35" fill="${t.text}" font-family="monospace" font-size="9" opacity="0.7">Contribution Activity</text>
        ${gridCells}
      </g>

      <rect x="40" y="170" width="420" height="5" rx="2" fill="${t.bg}"/>
      <rect x="40" y="170" width="320" height="5" rx="2" fill="url(#fire-grad)"/>
    </svg>`;
    }
}