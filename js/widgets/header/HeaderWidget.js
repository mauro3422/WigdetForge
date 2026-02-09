import Widget from '/js/core/Widget.js';

export default class HeaderWidget extends Widget {
    generate(t, data = {}) {
        const name = data.name || 'MAURO';
        const roles = data.roles || ['Developer', 'AI Enthusiast', 'Builder'];

        return `
<svg width="800" height="200" viewBox="0 0 800 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="200" rx="15" fill="${t.bg}"/>
  <rect x="2" y="2" width="796" height="196" rx="13" stroke="url(#header_grad)" stroke-width="2" fill="none"/>
  <path d="M40 0V200M120 0V200M200 0V200M280 0V200M360 0V200M440 0V200M520 0V200M600 0V200M680 0V200M760 0V200" stroke="${t.border}" stroke-opacity="0.5"/>
  <path d="M0 40H800M0 120H800" stroke="${t.border}" stroke-opacity="0.5"/>
  <text x="50%" y="45%" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="42" fill="${t.text}" style="filter: drop-shadow(0px 0px 8px ${t.accent}80);">HOLA, SOY ${name}</text>
  <text x="50%" y="70%" text-anchor="middle" font-family="'Courier New', monospace" font-size="18" fill="${t.text}" opacity="0.7">
    ${roles.map(role => `< ${role} />`).join('  ')}
  </text>
  <circle cx="750" cy="50" r="10" fill="${t.success}"><animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/></circle>
  <defs>
    <linearGradient id="header_grad" x1="0" y1="0" x2="800" y2="200" gradientUnits="userSpaceOnUse">
      <stop stop-color="${t.grad1}"/><stop offset="0.5" stop-color="${t.grad2}"/><stop offset="1" stop-color="${t.grad3}"/></linearGradient>
  </defs>
</svg>`;
    }
}