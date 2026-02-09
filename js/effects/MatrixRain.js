/**
 * Matrix Rain Effect
 * Renders falling code characters on a background canvas.
 */
export default class MatrixRain {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.columns = [];
        this.fontSize = 14;
        this.drops = [];
        this.active = true;

        // Katakana + Latin characters
        this.chars = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポ1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    }

    init() {
        if (!this.canvas || !this.ctx) return;

        this.resize();
        window.addEventListener('resize', () => this.resize());

        // Initialize drops
        const colCount = Math.floor(this.width / this.fontSize);
        this.drops = Array(colCount).fill(1).map(() => Math.random() * -100); // Start above screen

        this.animate();
    }

    resize() {
        if (!this.canvas) return;
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;

        // Re-init drops if width changes significantly
        const colCount = Math.floor(this.width / this.fontSize);
        if (colCount !== this.drops.length) {
            this.drops = Array(colCount).fill(1);
        }
    }

    animate() {
        if (!this.active) return;

        // Semi-transparent black to create trail effect
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.width, this.height);

        this.ctx.fillStyle = '#0F0'; // Green text
        this.ctx.font = `${this.fontSize}px monospace`;

        for (let i = 0; i < this.drops.length; i++) {
            const text = this.chars.charAt(Math.floor(Math.random() * this.chars.length));

            // Randomly brighter characters
            if (Math.random() > 0.95) {
                this.ctx.fillStyle = '#FFF';
            } else {
                this.ctx.fillStyle = '#0F0';
            }

            this.ctx.fillText(text, i * this.fontSize, this.drops[i] * this.fontSize);

            // Send drop back to top randomly after it crosses screen
            if (this.drops[i] * this.fontSize > this.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }

            this.drops[i]++;
        }

        requestAnimationFrame(() => this.animate());
    }

    toggle() {
        this.active = !this.active;
        if (this.active) this.animate();
    }
}