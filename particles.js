/**
 * Particle Background System
 * Renders ambient floating cyan particles on a canvas.
 */

export class ParticleBackground {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.isActive = true;
        
        // Config
        this.config = {
            particleCount: window.innerWidth < 768 ? 50 : 120,
            baseColor: '0, 240, 255', // Cyan
            minSize: 0.5,
            maxSize: 2.5,
            minSpeed: 0.1,
            maxSpeed: 0.5,
            connectionDistance: 120,
            mouseInfluenceRadius: 150
        };

        this.init();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        this.createParticles();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        // Recalculate particle count on resize if transitioning between mobile/desktop
        const newCount = window.innerWidth < 768 ? 50 : 120;
        if (Math.abs(this.config.particleCount - newCount) > 20) {
            this.config.particleCount = newCount;
            this.createParticles();
        }
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.config.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * (this.config.maxSize - this.config.minSize) + this.config.minSize,
                vx: (Math.random() - 0.5) * this.config.maxSpeed,
                vy: (Math.random() - 0.5) * this.config.maxSpeed,
                opacity: Math.random() * 0.5 + 0.1
            });
        }
    }

    drawConnections(p1, index) {
        for (let j = index + 1; j < this.particles.length; j++) {
            const p2 = this.particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < this.config.connectionDistance) {
                const opacity = 1 - (distance / this.config.connectionDistance);
                this.ctx.beginPath();
                this.ctx.strokeStyle = `rgba(${this.config.baseColor}, ${opacity * 0.2})`;
                this.ctx.lineWidth = 0.5;
                this.ctx.moveTo(p1.x, p1.y);
                this.ctx.lineTo(p2.x, p2.y);
                this.ctx.stroke();
            }
        }
    }

    animate() {
        if (!this.isActive) return;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];

            // Update position
            p.x += p.vx;
            p.y += p.vy;

            // Bounce off edges
            if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;

            // Mouse interaction (subtle repel)
            const dx = p.x - this.mouseX;
            const dy = p.y - this.mouseY;
            const distanceToMouse = Math.sqrt(dx * dx + dy * dy);

            if (distanceToMouse < this.config.mouseInfluenceRadius) {
                const force = (this.config.mouseInfluenceRadius - distanceToMouse) / this.config.mouseInfluenceRadius;
                p.x += (dx / distanceToMouse) * force * 0.5;
                p.y += (dy / distanceToMouse) * force * 0.5;
            }

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(${this.config.baseColor}, ${p.opacity})`;
            this.ctx.fill();

            // Draw connections
            this.drawConnections(p, i);
        }

        requestAnimationFrame(() => this.animate());
    }

    destroy() {
        this.isActive = false;
        window.removeEventListener('resize', this.resize);
    }
}
