import Widget from '/js/core/Widget.js';

export default class SystemMonitorWidget extends Widget {
    generate(t, data = {}) {
        const width = this.config.width || 500;
        const height = this.config.height || 200;
        
        const metrics = [
            { name: 'CPU', value: 45, icon: '◈' },
            { name: 'MEM', value: 62, icon: '◉' },
            { name: 'NET', value: 78, icon: '◐' },
            { name: 'DISK', value: 34, icon: '◑' }
        ];

        const historyLength = 40;
        let historyPoints = '';
        for (let i = 0; i < historyLength; i++) {
            const x = 280 + (i * 5);
            const value = 30 + Math.random() * 40;
            const y = 130 - value;
            historyPoints += `${x},${y} `;
        }

        let metricsHTML = '';
        metrics.forEach((metric) => {
            const barWidth = metric.value * 1;
            const color = metric.value > 80 ? '#ff4444' : metric.value > 60 ? '#ffaa00' : t.accent;
            metricsHTML += `
              <g transform="translate(30, 0)">
                <text x="0" y="0" fill="${t.text}" font-family="monospace" font-size="10">${metric.icon} ${metric.name}</text>
                <rect x="50" y="-8" width="100" height="8" rx="2" fill="${t.bg}" stroke="${t.border}" stroke-width="0.5"/>
                <rect x="50" y="-8" width="${barWidth}" height="8" rx="2" fill="${color}"/>
                <text x="160" y="0" fill="${t.accent}" font-family="monospace" font-size="9">${metric.value}%</text>
              </g>`;
        });

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes monitor-pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        @keyframes scan {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        .blink {
          animation: monitor-pulse 1s infinite;
        }
        .scan-line {
          animation: scan 3s linear infinite;
        }
        .energy-boost .scan-line {
          animation-duration: 0.8s;
        }
      </style>

      <defs>
        <linearGradient id="monitor-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <rect x="10" y="10" width="480" height="180" rx="5" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <text x="30" y="35" fill="${t.accent}" font-family="monospace" font-size="9" class="blink">● SYSTEM_MONITOR_V2.0</text>
      <rect x="180" y="28" width="6" height="6" rx="3" fill="#00ff00" class="blink"/>
      <text x="192" y="35" fill="${t.text}" font-family="monospace" font-size="8">ONLINE</text>

      <g transform="translate(0, 55)">
        ${metricsHTML}
      </g>

      <g>
        <text x="280" y="55" fill="${t.text}" font-family="monospace" font-size="8" opacity="0.7">CPU_HISTORY</text>
        <rect x="280" y="60" width="195" height="75" fill="${t.bg}" stroke="${t.border}" stroke-width="0.5"/>
        <polyline points="${historyPoints}" fill="none" stroke="${t.accent}" stroke-width="1"/>
        <polygon points="280,135 ${historyPoints} 480,135" fill="url(#monitor-grad)" opacity="0.3"/>
        
        <line x1="280" y1="85" x2="475" y2="85" stroke="${t.border}" stroke-width="0.5" opacity="0.3" stroke-dasharray="2 2"/>
        <line x1="280" y1="110" x2="475" y2="110" stroke="${t.border}" stroke-width="0.5" opacity="0.3" stroke-dasharray="2 2"/>
      </g>

      <rect x="280" y="60" width="30" height="75" fill="url(#monitor-grad)" opacity="0.3" class="scan-line"/>

      <text x="30" y="185" fill="${t.accent}" font-family="monospace" font-size="7" opacity="0.6">UPTIME: 42d 13h 37m | LOAD: 0.42</text>
    </svg>`;
    }
}