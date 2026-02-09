import Widget from '/js/core/Widget.js';

export default class OrbitalSkillsWidget extends Widget {
    generate(t, data = {}) {
        const { width, height } = this.config;
        const cx = width / 2;
        const cy = height / 2;

        const skills = [
            { name: 'REACT', color: '#61DAFB', orbit: 120, speed: 10, size: 15 },
            { name: 'NODE', color: '#339933', orbit: 120, speed: 10, offset: 3.14, size: 15 },

            { name: 'VUE', color: '#4FC08D', orbit: 180, speed: 15, size: 12 },
            { name: 'AWS', color: '#FF9900', orbit: 180, speed: 15, offset: 2, size: 12 },
            { name: 'DOCKER', color: '#2496ED', orbit: 180, speed: 15, offset: 4, size: 12 },

            { name: 'PYTHON', color: '#3776AB', orbit: 240, speed: 20, size: 18 },
            { name: 'RUST', color: '#DEA584', orbit: 240, speed: 20, offset: 3.14, size: 18 }
        ];

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-rev {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes pulse-core {
           0%, 100% { r: 30; opacity: 1; }
           50% { r: 35; opacity: 0.8; }
        }
        
        .orbit-group { transform-origin: ${cx}px ${cy}px; }
        .orbit-cw { animation: orbit linear infinite; }
        .orbit-ccw { animation: orbit-rev linear infinite; }
        
        .core { animation: pulse-core 3s ease-in-out infinite; }
        
        .energy-boost .orbit-cw { animation-duration: 2s !important; }
        .energy-boost .orbit-ccw { animation-duration: 3s !important; }
        .energy-boost .core { animation-duration: 0.5s; fill: ${t.accent}; }
      </style>

      <circle cx="${cx}" cy="${cy}" r="280" fill="url(#bg-grad)" opacity="0.2"/>
      <defs>
        <radialGradient id="bg-grad">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="${t.bg}" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <circle cx="${cx}" cy="${cy}" r="120" stroke="${t.border}" stroke-width="1" stroke-dasharray="5 5" opacity="0.5"/>
      <circle cx="${cx}" cy="${cy}" r="180" stroke="${t.border}" stroke-width="1" stroke-dasharray="10 5" opacity="0.3"/>
      <circle cx="${cx}" cy="${cy}" r="240" stroke="${t.border}" stroke-width="1" opacity="0.2"/>

      <circle cx="${cx}" cy="${cy}" r="30" fill="${t.accent}" class="core">
        <title>CORE SKILLS</title>
      </circle>
      <circle cx="${cx}" cy="${cy}" r="45" stroke="${t.accent}" stroke-width="1" opacity="0.5">
         <animate attributeName="r" values="45;50;45" dur="2s" repeatCount="indefinite"/>
         <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite"/>
      </circle>

      ${skills.map(skill => `
        <g class="orbit-group ${skill.orbit === 180 ? 'orbit-ccw' : 'orbit-cw'}" style="animation-duration: ${skill.speed}s">
          <g transform="rotate(${skill.offset ? skill.offset * 57.29 : 0} ${cx} ${cy})">
            <g transform="translate(${cx + skill.orbit}, ${cy})">
               <circle r="${skill.size}" fill="${t.bg}" stroke="${skill.color}" stroke-width="2"/>
               <text y="${skill.size + 15}" fill="${t.text}" font-size="10" font-family="monospace" text-anchor="middle" transform="rotate(-90)">${skill.name}</text>
            </g>
          </g>
        </g>
      `).join('')}

    </svg>`;
    }
}