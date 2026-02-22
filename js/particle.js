// Particle system for explosions and visual effects

class Particle {
    constructor(x, y, color = '#ff6600') {
        this.x = x;
        this.y = y;
        this.size = random(2, 6);
        this.speedX = random(-4, 4);
        this.speedY = random(-4, 4);
        this.color = color;
        this.life = 1.0;
        this.decay = random(0.015, 0.03);
        this.gravity = 0.1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += this.gravity;
        this.life -= this.decay;
        this.size *= 0.96;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.life;

        // Glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;

        // Draw particle
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    isDead() {
        return this.life <= 0 || this.size < 0.5;
    }
}

class ParticleSystem {
    constructor() {
        this.particles = [];
    }

    createExplosion(x, y, count = 20, colors = ['#ff6600', '#ff9900', '#ffcc00', '#ff3300']) {
        for (let i = 0; i < count; i++) {
            const color = colors[randomInt(0, colors.length)];
            this.particles.push(new Particle(x, y, color));
        }
    }

    createSmallExplosion(x, y, count = 15, colors = ['#ffff00', '#ffffff', '#ffcc00']) {
        this.createExplosion(x, y, count, colors);
    }

    createEnemyExplosion(x, y) {
        this.createExplosion(x, y, 30, ['#ff6600', '#ff9900', '#ffcc00', '#ff0000', '#ff3300']);
    }

    createPlayerExplosion(x, y) {
        this.createExplosion(x, y, 40, ['#00ff00', '#00ff99', '#ffffff', '#ffff00']);
    }

    update() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            this.particles[i].update();
            if (this.particles[i].isDead()) {
                this.particles.splice(i, 1);
            }
        }
    }

    draw(ctx) {
        this.particles.forEach(particle => particle.draw(ctx));
    }

    clear() {
        this.particles = [];
    }
}
