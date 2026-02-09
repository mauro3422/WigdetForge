import Widget from '/js/core/Widget.js';

export default class SynthCityWidget extends Widget {
    generate(t, data = {}) {
        const width = this.config.width || 500;
        const height = this.config.height || 200;
        
        // Generate city skyline
        const buildings = [
            { x: 30, w: 25, h: 80 },
            { x: 60, w: 20, h: 120 },
            { x: 85, w: 30, h: 60 },
            { x: 120, w: 25, h: 100 },
            { x: 150, w: 35, h: 140 },
            { x: 190, w: 20, h: 70 },
            { x: 215, w: 30, h: 110 },
            { x: 250, w: 25, h: 90 },
            { x: 280, w: 40, h: 130 },
            { x: 325, w: 20, h: 75 },
            { x: 350, w: 30, h: 105 },
            { x: 385, w: 25, h: 85 },
            { x: 415, w: 35, h: 115 },
            { x: 455, w: 25, h: 65 }
        ];

        // Generate buildings HTML
        let buildingsHTML = '';
        for (let i = 0; i < buildings.length; i++) {
            const b = buildings[i];
            const delay = i * 0.2;
            
            // Generate windows
            let windowsHTML = '';
            const rows = Math.floor(b.h / 15);
            const cols = Math.floor(b.w / 8);
            
            for (let j = 0; j < rows; j++) {
                for (let k = 0; k < cols; k++) {
                    if (Math.random() > 0.4) {
                        const wx = b.x + 3 + k * 8;
                        const wy = 150 - b.h + 5 + j * 15;
                        const wdelay = Math.random() * 2;
                        windowsHTML += `<rect x="${wx}" y="${wy}" width="4" height="8" fill="${t.accent}" class="window" style="animation-delay: ${wdelay}s"/>`;
                    }
                }
            }
            
            buildingsHTML += `
                <g class="building" style="animation-delay: ${delay}s">
                    <rect x="${b.x}" y="${150 - b.h}" width="${b.w}" height="${b.h}" fill="url(#building-grad)" stroke="${t.accent}" stroke-width="1"/>
                    ${windowsHTML}
                </g>
            `;
        }

        // Generate stars
        let starsHTML = '';
        for (let i = 0; i < 20; i++) {
            const sx = 30 + (i * 22) % 440;
            const sy = 30 + (i * 17) % 60;
            const op = 0.3 + (i % 5) * 0.15;
            const dur = 2 + (i % 4);
            const r = 1 + (i % 3) * 0.5;
            starsHTML += `<circle cx="${sx}" cy="${sy}" r="${r}" fill="white" opacity="${op}">
                <animate attributeName="opacity" values="${op};1;${op}" dur="${dur}s" repeatCount="indefinite"/>
            </circle>`;
        }

        return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <style>
                @keyframes city-glow {
                    0%, 100% { opacity: 0.5; filter: drop-shadow(0 0 2px ${t.accent}); }
                    50% { opacity: 1; filter: drop-shadow(0 0 8px ${t.accent}); }
                }
                @keyframes window-blink {
                    0%, 100% { opacity: 0.2; }
                    50% { opacity: 0.8; }
                }
                @keyframes sun-pulse {
                    0%, 100% { opacity: 0.6; }
                    50% { opacity: 0.9; }
                }
                @keyframes car-move {
                    0% { transform: translateX(-50px); }
                    100% { transform: translateX(550px); }
                }
                .building { animation: city-glow 4s ease-in-out infinite; }
                .window { animation: window-blink 2s infinite; }
                .synth-sun { animation: sun-pulse 3s ease-in-out infinite; }
                .car { animation: car-move 8s linear infinite; }
                .energy-boost .building { animation-duration: 1s; }
                .energy-boost .window { animation-duration: 0.3s; }
            </style>
            <defs>
                <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#1a0b2e"/>
                    <stop offset="50%" stop-color="#2d1b4e"/>
                    <stop offset="100%" stop-color="${t.bg}"/>
                </linearGradient>
                <linearGradient id="sun-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ff00ff"/>
                    <stop offset="100%" stop-color="#00ffff"/>
                </linearGradient>
                <linearGradient id="building-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.3"/>
                    <stop offset="100%" stop-color="${t.accent}" stop-opacity="0.1"/>
                </linearGradient>
            </defs>
            <rect x="20" y="20" width="460" height="160" rx="10" fill="url(#sky-grad)" stroke="${t.border}" stroke-width="1"/>
            <g class="synth-sun" transform="translate(250, 100)">
                <circle cx="0" cy="0" r="40" fill="url(#sun-grad)" filter="drop-shadow(0 0 20px #ff00ff)"/>
            </g>
            <g transform="translate(0, 50)">
                ${buildingsHTML}
            </g>
            <line x1="20" y1="150" x2="480" y2="150" stroke="#ff00ff" stroke-width="2" filter="drop-shadow(0 0 10px #ff00ff)"/>
            <g class="car">
                <rect x="0" y="165" width="15" height="3" fill="#ff0000" opacity="0.8" filter="blur(2px)"/>
                <rect x="0" y="168" width="15" height="3" fill="#ffaa00" opacity="0.8" filter="blur(2px)"/>
            </g>
            ${starsHTML}
            <text x="250" y="45" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="14" font-weight="bold" filter="drop-shadow(0 0 5px ${t.accent})">SYNTH CITY</text>
        </svg>`;
    }
}