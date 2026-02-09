import Widget from '/js/core/Widget.js';

export default class GlitchWidget extends Widget {
    generate(t, data = {}) {
        return `
<svg width="400" height="80" viewBox="0 0 400 80" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="80" fill="${t.bg}"/>
  <style>
    .glitch-text { font-family: 'Arial Black', sans-serif; font-size: 40px; font-weight: 900; }
    .layer-r { fill: ${t.grad3}; opacity: 0.7; }
    .layer-b { fill: ${t.grad1}; opacity: 0.7; }
    .layer-w { fill: ${t.text}; }
    @keyframes glitch-svg { 0% { transform: translate(0); } 20% { transform: translate(-2px, 2px); } 100% { transform: translate(0); } }
    .anim-r { animation: glitch-svg 2s infinite linear alternate-reverse; }
    .anim-b { animation: glitch-svg 2s infinite linear alternate; }
  </style>
  <text x="50%" y="55" text-anchor="middle" class="glitch-text layer-r anim-r">${data.text || 'PROJECTS'}</text>
  <text x="50%" y="55" text-anchor="middle" class="glitch-text layer-b anim-b">${data.text || 'PROJECTS'}</text>
  <text x="50%" y="55" text-anchor="middle" class="glitch-text layer-w">${data.text || 'PROJECTS'}</text>
</svg>`;
    }
}