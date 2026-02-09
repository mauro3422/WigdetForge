import Widget from '/js/core/Widget.js';

export default class NeonHudWidget extends Widget {
    generate(t, data = {}) {
        return `
<svg width="450" height="200" viewBox="0 0 450 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="450" height="200" rx="10" fill="${t.bg}"></rect>
  <path d="M0 20 H450 M0 60 H450 M0 100 H450 M0 140 H450 M0 180 H450 M40 0 V200 M120 0 V200 M200 0 V200 M280 0 V200 M360 0 V200 M440 0 V200" stroke="${t.border}" opacity="0.2"></path>
  
  <path d="M10 10 L40 10 L50 20 H400 L410 10 H440 V40 L430 50 V150 L440 160 V190 H410 L400 180 H50 L40 190 H10 V160 L20 150 V50 L10 40 V10 Z" fill="none" stroke="${t.accent}" stroke-width="1.5" opacity="0.8"></path>
  
  <circle cx="225" cy="100" r="40" fill="${t.card}" stroke="${t.grad2}" stroke-width="2"></circle>
  <circle cx="225" cy="100" r="35" fill="none" stroke="${t.grad2}" stroke-width="1" stroke-dasharray="5 5" opacity="0.5">
    <animateTransform attributeName="transform" type="rotate" from="0 225 100" to="360 225 100" dur="10s" repeatCount="indefinite"/>
  </circle>
  <text x="225" y="90" text-anchor="middle" font-family="Arial" font-size="10" fill="${t.accent}">LEVEL</text>
  <text x="225" y="115" text-anchor="middle" font-family="Arial" font-weight="900" font-size="28" fill="white" style="text-shadow: 0 0 10px ${t.grad2}">${data.level || 42}</text>

  <g transform="translate(80, 100)">
    <text x="0" y="-30" text-anchor="middle" font-family="monospace" font-size="12" fill="${t.text}">STARS</text>
    <text x="0" y="-10" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="16" fill="white">${data.stars || '1.2k'}</text>
    <rect x="-30" y="5" width="60" height="4" fill="${t.border}"></rect>
    <rect x="-30" y="5" width="45" height="4" fill="${t.grad1}">
        <animate attributeName="width" values="0;45" dur="1s" fill="freeze"/>
    </rect>
  </g>

  <g transform="translate(370, 100)">
    <text x="0" y="-30" text-anchor="middle" font-family="monospace" font-size="12" fill="${t.text}">COMMITS</text>
    <text x="0" y="-10" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="16" fill="white">${data.commits || 845}</text>
    <rect x="-30" y="5" width="60" height="4" fill="${t.border}"></rect>
    <rect x="-30" y="5" width="50" height="4" fill="${t.grad3}">
        <animate attributeName="width" values="0;50" dur="1.2s" fill="freeze"/>
    </rect>
  </g>

  <text x="225" y="165" text-anchor="middle" font-family="monospace" font-size="10" fill="${t.text}">PULL REQUESTS: <tspan fill="${t.success}">${data.prs || 128}</tspan></text>
</svg>`;
    }
}