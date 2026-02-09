import Widget from '/js/core/Widget.js';

export default class DonutWidget extends Widget {
    generate(t, data = {}) {
        const width = this.config.width || 500;
        const height = this.config.height || 200;
        const cx = 140;
        const cy = 100;
        const outerRadius = 70;
        const innerRadius = 45;

        const stats = [
            { label: 'JS', value: 45, color: '#f1e05a' },
            { label: 'TS', value: 25, color: '#2b7489' },
            { label: 'PY', value: 20, color: '#3572A5' },
            { label: 'CSS', value: 10, color: '#563d7c' }
        ];

        let currentAngle = -Math.PI / 2;
        let segments = '';
        
        stats.forEach((stat) => {
            const angle = (stat.value / 100) * 2 * Math.PI;
            const endAngle = currentAngle + angle;
            
            const x1 = cx + outerRadius * Math.cos(currentAngle);
            const y1 = cy + outerRadius * Math.sin(currentAngle);
            const x2 = cx + outerRadius * Math.cos(endAngle);
            const y2 = cy + outerRadius * Math.sin(endAngle);
            
            const x3 = cx + innerRadius * Math.cos(endAngle);
            const y3 = cy + innerRadius * Math.sin(endAngle);
            const x4 = cx + innerRadius * Math.cos(currentAngle);
            const y4 = cy + innerRadius * Math.sin(currentAngle);
            
            const largeArc = angle > Math.PI ? 1 : 0;
            
            segments += `
                <path d="M ${x1} ${y1} A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${x2} ${y2}
                         L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4} Z"
                      fill="${stat.color}" opacity="0.9"/>`;
            
            currentAngle = endAngle;
        });

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .donut-chart {
          transform-origin: ${cx}px ${cy}px;
          animation: rotate 30s linear infinite;
        }
        .energy-boost .donut-chart {
          animation-duration: 8s;
        }
      </style>

      <rect x="10" y="10" width="480" height="180" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <g class="donut-chart">
        ${segments}
      </g>

      <g>
        <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="12" font-weight="bold">LANGS</text>
        <text x="${cx}" y="${cy + 12}" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="9">DIST</text>
      </g>

      <g transform="translate(280, 50)">
        ${stats.map((stat, i) => `
          <g transform="translate(0, ${i * 28})">
            <rect x="0" y="0" width="14" height="14" rx="2" fill="${stat.color}"/>
            <text x="22" y="10" fill="${t.text}" font-family="monospace" font-size="10">${stat.label}</text>
            <text x="70" y="10" fill="${t.accent}" font-family="monospace" font-size="10">${stat.value}%</text>
          </g>
        `).join('')}
      </g>
    </svg>`;
    }
}