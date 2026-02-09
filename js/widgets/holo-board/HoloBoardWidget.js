import Widget from '/js/core/Widget.js';

export default class HoloBoardWidget extends Widget {
    generate(t, data = {}) {
        const width = this.config.width || 500;
        const height = this.config.height || 200;
        
        const boardItems = [
            { title: 'Projects', value: '47', icon: '◈', status: 'active' },
            { title: 'Commits', value: '1.3K', icon: '◉', status: 'active' },
            { title: 'Issues', value: '23', icon: '◐', status: 'warning' },
            { title: 'PRs', value: '12', icon: '◑', status: 'success' }
        ];

        let itemsHTML = '';
        boardItems.forEach((item, i) => {
            const x = i * 110;
            const statusColor = item.status === 'warning' ? '#ffaa00' : item.status === 'success' ? '#00ff00' : t.accent;
            
            itemsHTML += `
              <g class="holo-item" transform="translate(${x}, 0)">
                <rect x="0" y="0" width="95" height="85" rx="6" fill="url(#holo-grad)" stroke="${statusColor}" stroke-width="1" filter="url(#holo-glow)"/>
                
                <circle cx="47" cy="22" r="12" fill="${t.bg}" stroke="${statusColor}" stroke-width="1"/>
                <text x="47" y="26" text-anchor="middle" fill="${statusColor}" font-family="monospace" font-size="11">${item.icon}</text>
                <text x="47" y="52" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="16" font-weight="bold">${item.value}</text>
                <text x="47" y="70" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="8">${item.title}</text>
                
                <circle cx="85" cy="8" r="2.5" fill="${statusColor}">
                  <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>
                </circle>
              </g>`;
        });

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes scan-holo {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
        .holo-item {
          animation: float 3s ease-in-out infinite;
        }
        .holo-item:nth-child(2) { animation-delay: 0.2s; }
        .holo-item:nth-child(3) { animation-delay: 0.4s; }
        .holo-item:nth-child(4) { animation-delay: 0.6s; }
        .holo-scan {
          animation: scan-holo 4s linear infinite;
        }
        .energy-boost .holo-item {
          animation-duration: 1s;
        }
      </style>

      <defs>
        <linearGradient id="holo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.1"/>
          <stop offset="50%" stop-color="${t.accent}" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="${t.accent}" stop-opacity="0.1"/>
        </linearGradient>

        <linearGradient id="holo-scan-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0"/>
          <stop offset="50%" stop-color="${t.accent}" stop-opacity="0.6"/>
          <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
        </linearGradient>

        <pattern id="holo-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${t.accent}" stroke-width="0.3" opacity="0.2"/>
        </pattern>

        <filter id="holo-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <rect x="10" y="10" width="480" height="180" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>
      <rect x="10" y="10" width="480" height="180" rx="10" fill="url(#holo-grid)"/>

      <text x="250" y="40" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="11" font-weight="bold">◊ HOLOGRAPHIC DASHBOARD ◊</text>

      <g transform="translate(45, 60)">
        ${itemsHTML}
      </g>

      <rect x="45" y="60" width="420" height="15" fill="url(#holo-scan-grad)" opacity="0.3" class="holo-scan"/>

      <path d="M20 20 L35 20 M20 20 L20 35" stroke="${t.accent}" stroke-width="2" fill="none"/>
      <path d="M480 20 L465 20 M480 20 L480 35" stroke="${t.accent}" stroke-width="2" fill="none"/>
      <path d="M20 180 L35 180 M20 180 L20 165" stroke="${t.accent}" stroke-width="2" fill="none"/>
      <path d="M480 180 L465 180 M480 180 L480 165" stroke="${t.accent}" stroke-width="2" fill="none"/>
    </svg>`;
    }
}