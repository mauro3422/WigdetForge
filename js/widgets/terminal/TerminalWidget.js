import Widget from '/js/core/Widget.js';

export default class TerminalWidget extends Widget {
    generate(t, data = {}) {
        const width = this.config.width || 500;
        const height = this.config.height || 200;
        const username = data.username || 'user';
        
        const terminalLines = [
            { text: '$ ssh ' + username + '@github.com', color: t.accent, delay: 0 },
            { text: 'Connected to GitHub...', color: '#00ff00', delay: 0.5 },
            { text: '$ git status', color: t.accent, delay: 1 },
            { text: 'On branch main', color: t.text, delay: 1.5 },
            { text: "Your branch is up to date with 'origin/main'", color: t.text, delay: 1.7 },
            { text: '$ ls -la projects/', color: t.accent, delay: 2.5 },
            { text: 'drwxr-xr-x 5 ' + username + ' dev 4096 Jan 15 09:30 .', color: t.text, delay: 3 },
            { text: 'drwxr-xr-x 12 ' + username + ' dev 4096 Jan 15 09:30 ..', color: t.text, delay: 3.2 },
            { text: '-rw-r--r-- 1 ' + username + ' dev 2048 Jan 15 10:00 awesome-app', color: t.accent, delay: 3.4 },
            { text: '$ _', color: t.accent, delay: 4, isCursor: true }
        ];

        // Generate lines
        let linesHTML = '';
        for (let i = 0; i < terminalLines.length; i++) {
            const line = terminalLines[i];
            const y = 65 + i * 12;
            const className = line.isCursor ? 'terminal-line cursor' : 'terminal-line';
            linesHTML += `<text x="35" y="${y}" fill="${line.color}" font-family="monospace" font-size="9" class="${className}" style="animation-delay: ${line.delay}s">${line.text}</text>`;
        }

        return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <style>
                @keyframes blink-cursor {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }
                @keyframes type-line {
                    0% { opacity: 0; }
                    100% { opacity: 1; }
                }
                @keyframes terminal-flicker {
                    0%, 100% { opacity: 0.02; }
                    50% { opacity: 0.05; }
                }
                .cursor {
                    animation: blink-cursor 1s step-end infinite;
                }
                .terminal-line {
                    opacity: 0;
                    animation: type-line 0.1s forwards;
                }
                .screen-flicker {
                    animation: terminal-flicker 0.1s infinite;
                }
                .energy-boost .cursor {
                    animation-duration: 0.3s;
                }
                .energy-boost .terminal-line {
                    animation-duration: 0.05s;
                }
            </style>
            
            <defs>
                <pattern id="scanlines" width="4" height="4" patternUnits="userSpaceOnUse">
                    <rect width="4" height="2" fill="#000" opacity="0.3"/>
                </pattern>
                <linearGradient id="terminal-glow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.1"/>
                    <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
                </linearGradient>
            </defs>
            
            <rect x="20" y="20" width="460" height="160" rx="8" fill="#0d1117" stroke="${t.border}" stroke-width="2"/>
            <rect x="20" y="20" width="460" height="25" rx="8" fill="#21262d"/>
            <rect x="20" y="35" width="460" height="10" fill="#21262d"/>
            
            <circle cx="40" cy="32" r="5" fill="#ff5f56"/>
            <circle cx="55" cy="32" r="5" fill="#ffbd2e"/>
            <circle cx="70" cy="32" r="5" fill="#27c93f"/>
            
            <text x="250" y="36" text-anchor="middle" fill="#8b949e" font-family="monospace" font-size="10">${username}@github: ~/projects</text>
            
            <rect x="25" y="50" width="450" height="125" fill="url(#scanlines)" opacity="0.3" pointer-events="none"/>
            <rect x="25" y="50" width="450" height="125" fill="url(#terminal-glow)" class="screen-flicker" pointer-events="none"/>
            
            ${linesHTML}
        </svg>`;
    }
}