import Widget from '/js/core/Widget.js';

export default class RadarWidget extends Widget {
    generate(t, data = {}) {
        const { width, height } = this.config;
        const cx = 150;
        const cy = 100;
        const maxRadius = 70;
        
        const skills = [
            { name: 'Frontend', value: 90 },
            { name: 'Backend', value: 85 },
            { name: 'DevOps', value: 70 },
            { name: 'Mobile', value: 65 },
            { name: 'Design', value: 75 },
            { name: 'Testing', value: 80 }
        ];

        const angleStep = (2 * Math.PI) / skills.length;
        
        // Generate grid lines
        let gridLines = '';
        for (let i = 1; i <= 4; i++) {
            const radius = (maxRadius / 4) * i;
            let points = '';
            for (let j = 0; j < skills.length; j++) {
                const angle = j * angleStep - Math.PI / 2;
                const x = cx + radius * Math.cos(angle);
                const y = cy + radius * Math.sin(angle);
                points += `${x},${y} `;
            }
            gridLines += `<polygon points="${points}" fill="none" stroke="${t.border}" stroke-width="1" opacity="0.3"/>`;
        }

        // Generate axis lines and labels
        let axes = '';
        let labels = '';
        skills.forEach((skill, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const x = cx + maxRadius * Math.cos(angle);
            const y = cy + maxRadius * Math.sin(angle);
            const labelX = cx + (maxRadius + 20) * Math.cos(angle);
            const labelY = cy + (maxRadius + 20) * Math.sin(angle);
            
            axes += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${t.border}" stroke-width="1" opacity="0.3"/>`;
            labels += `<text x="${labelX}" y="${labelY}" text-anchor="middle" dominant-baseline="middle" fill="${t.text}" font-family="monospace" font-size="9">${skill.name}</text>`;
        });

        // Generate data polygon
        let dataPoints = '';
        skills.forEach((skill, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const radius = (skill.value / 100) * maxRadius;
            const x = cx + radius * Math.cos(angle);
            const y = cy + radius * Math.sin(angle);
            dataPoints += `${x},${y} `;
        });

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes radar-sweep {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse-area {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        .radar-grid {
          animation: pulse-area 3s ease-in-out infinite;
        }
        .sweep-line {
          transform-origin: ${cx}px ${cy}px;
          animation: radar-sweep 4s linear infinite;
        }
        .energy-boost .sweep-line {
          animation-duration: 1s;
        }
      </style>

      <defs>
        <linearGradient id="radar-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="${t.secondary || t.accent}" stop-opacity="0.2"/>
        </linearGradient>
        <filter id="radar-glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <!-- Card background -->
      <rect x="20" y="20" width="460" height="160" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <!-- Radar chart -->
      <g transform="translate(0, 0)">
        ${gridLines}
        ${axes}
        
        <!-- Data area -->
        <polygon points="${dataPoints}" fill="url(#radar-grad)" stroke="${t.accent}" stroke-width="2" class="radar-grid" filter="url(#radar-glow)"/>
        
        <!-- Data points -->
        ${skills.map((skill, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const radius = (skill.value / 100) * maxRadius;
            const x = cx + radius * Math.cos(angle);
            const y = cy + radius * Math.sin(angle);
            return `<circle cx="${x}" cy="${y}" r="4" fill="${t.accent}"/>`;
        }).join('')}
        
        ${labels}
        
        <!-- Sweep line -->
        <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - maxRadius}" stroke="${t.accent}" stroke-width="2" opacity="0.5" class="sweep-line"/>
      </g>

      <!-- Stats summary -->
      <g transform="translate(280, 50)">
        <text x="0" y="0" fill="${t.text}" font-family="monospace" font-size="12" font-weight="bold">SKILL RADAR</text>
        ${skills.map((skill, i) => `
          <g transform="translate(0, ${25 + i * 18})">
            <rect x="0" y="5" width="${skill.value * 0.8}" height="8" rx="2" fill="${t.accent}" opacity="0.7"/>
            <text x="0" y="0" fill="${t.text}" font-family="monospace" font-size="8">${skill.name}</text>
            <text x="85" y="12" fill="${t.accent}" font-family="monospace" font-size="8">${skill.value}%</text>
          </g>
        `).join('')}
      </g>
    </svg>`;
    }
}