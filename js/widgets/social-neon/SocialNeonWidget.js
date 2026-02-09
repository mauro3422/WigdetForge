import Widget from '/js/core/Widget.js';

export default class SocialNeonWidget extends Widget {
    generate(t, data = {}) {
        const { width, height } = this.config;
        const username = data.username || 'developer';

        const socialLinks = [
            { name: 'GitHub', icon: '◈', handle: `@${username}`, color: '#6e5494', url: 'github.com' },
            { name: 'Twitter', icon: '◉', handle: `@${username}`, color: '#1da1f2', url: 'twitter.com' },
            { name: 'LinkedIn', icon: '◐', handle: `@${username}`, color: '#0077b5', url: 'linkedin.com' },
            { name: 'Discord', icon: '◑', handle: `@${username}`, color: '#5865f2', url: 'discord.com' }
        ];

        return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes neon-flicker {
          0%, 100% { filter: drop-shadow(0 0 5px ${t.accent}); opacity: 1; }
          5% { opacity: 0.9; }
          10% { opacity: 1; }
          15% { opacity: 0.8; }
          20% { opacity: 1; }
          50% { filter: drop-shadow(0 0 15px ${t.accent}); }
        }
        @keyframes icon-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        @keyframes border-flow {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 100; }
        }
        .neon-border {
          stroke-dasharray: 10 5;
          animation: border-flow 3s linear infinite;
        }
        .social-icon {
          animation: icon-pulse 2s ease-in-out infinite;
        }
        .social-icon:nth-child(2) { animation-delay: 0.2s; }
        .social-icon:nth-child(3) { animation-delay: 0.4s; }
        .social-icon:nth-child(4) { animation-delay: 0.6s; }
        .social-link:hover {
          filter: brightness(1.3);
        }
        .energy-boost .neon-border {
          animation-duration: 1s;
        }
        .energy-boost .social-icon {
          animation-duration: 0.5s;
        }
      </style>

      <defs>
        <linearGradient id="social-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="${t.secondary || t.accent}" stop-opacity="0.4"/>
        </linearGradient>

        <filter id="social-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <!-- Card background -->
      <rect x="20" y="20" width="460" height="160" rx="15" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>

      <!-- Animated neon border -->
      <rect x="25" y="25" width="450" height="150" rx="12" fill="none" stroke="url(#social-grad)" stroke-width="3" class="neon-border" filter="url(#social-glow)"/>

      <!-- Header -->
      <text x="250" y="50" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="14" font-weight="bold" filter="url(#social-glow)">CONNECT WITH ME</text>
      
      <line x1="150" y1="55" x2="350" y2="55" stroke="${t.accent}" stroke-width="1" opacity="0.5"/>

      <!-- Social links -->
      <g transform="translate(50, 80)">
        ${socialLinks.map((social, i) => {
          const x = i * 105;
          return `
            <g transform="translate(${x}, 0)" class="social-link">
              <circle cx="40" cy="25" r="25" fill="${t.bg}" stroke="${social.color}" stroke-width="2" 
                      class="social-icon" filter="url(#social-glow)" style="animation-delay: ${i * 0.2}s"/>
              <text x="40" y="30" text-anchor="middle" fill="${social.color}" font-family="monospace" font-size="16"
                      class="social-icon" style="animation-delay: ${i * 0.2}s">${social.icon}</text>
              <text x="40" y="65" text-anchor="middle" fill="${social.color}" font-family="monospace" font-size="9" font-weight="bold"
                      filter="url(#social-glow)">${social.name}</text>
              <text x="40" y="78" text-anchor="middle" fill="${t.text}" font-family="monospace" font-size="8" opacity="0.7"
                      class="social-icon" style="animation-delay: ${i * 0.2}s">${social.handle}</text>
              <text x="40" y="90" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="6" opacity="0.5"
                      class="social-icon" style="animation-delay: ${i * 0.2}s">${social.url}</text>
            </g>
          `;
        }).join('')}
      </g>

      <!-- Corner accents -->
      <path d="M30 30 L50 30 M30 30 L30 50" stroke="${t.accent}" stroke-width="2"/>
      <path d="M470 30 L450 30 M470 30 L470 50" stroke="${t.accent}" stroke-width="2"/>
      <path d="M30 170 L50 170 M30 170 L30 150" stroke="${t.accent}" stroke-width="2"/>
      <path d="M470 170 L450 170 M470 170 L470 150" stroke="${t.accent}" stroke-width="2"/>

      <!-- Network decoration -->
      <g opacity="0.2">
        <line x1="90" y1="105" x2="195" y2="105" stroke="${t.accent}" stroke-width="1" stroke-dasharray="2 2"/>
        <line x1="195" y1="105" x2="300" y2="105" stroke="${t.accent}" stroke-width="1" stroke-dasharray="2 2"/>
        <line x1="300" y1="105" x2="405" y2="105" stroke="${t.accent}" stroke-width="1" stroke-dasharray="2 2"/>
      </g>

      <!-- Footer -->
      <text x="250" y="160" text-anchor="middle" fill="${t.accent}" font-family="monospace" font-size="8" opacity="0.6"
003eFOLLOW // CONNECT // COLLABORATE</text>
    </svg>`;
    }
}