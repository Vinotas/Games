// Enemy classes for multiple enemy types (Milestone 2)

class Enemy {
    constructor(x, y, imageLoader, type = 1) {
        this.x = x;
        this.y = y;
        this.imageLoader = imageLoader;
        this.type = type;

        // Type-specific properties
        this.setupTypeProperties();

        // Movement - sine wave pattern
        this.initialX = x;
        this.time = random(0, Math.PI * 2);

        // Animation
        this.frameIndex = 0;
        this.frameTimer = 0;

        // Shooting
        this.shootTimer = 0;
        this.canShoot = true;

        // Visual
        this.isDestroyed = false;
        this.hitFlashTimer = 0;
    }

    setupTypeProperties() {
        switch(this.type) {
            case 1: // Light Fighter Ship - Basic
                this.width = 48;
                this.height = 48;
                this.speedY = 1.2;
                this.amplitude = random(80, 120);
                this.frequency = random(0.015, 0.025);
                this.frameDelay = 8;
                this.frames = ['enemy1_1', 'enemy1_2', 'enemy1_3'];
                this.shootDelay = randomInt(100, 200);
                this.health = 1;
                this.maxHealth = 1;
                this.points = 100;
                this.color = '#00aaff';
                break;

            case 2: // Medium Fighter Ship - Tank
                this.width = 56;
                this.height = 56;
                this.speedY = 0.9;
                this.amplitude = random(60, 100);
                this.frequency = random(0.01, 0.02);
                this.frameDelay = 8;
                this.frames = ['enemy2_1']; // Static ship
                this.shootDelay = randomInt(80, 150);
                this.health = 2;
                this.maxHealth = 2;
                this.points = 250;
                this.color = '#ff9900';
                break;

            case 3: // Heavy Cruiser - Mini-boss
                this.width = 64;
                this.height = 64;
                this.speedY = 0.6;
                this.amplitude = random(40, 80);
                this.frequency = random(0.008, 0.015);
                this.frameDelay = 10;
                this.frames = ['enemy3_1', 'enemy3_2', 'enemy3_3'];
                this.shootDelay = randomInt(60, 120);
                this.health = 4; // Reduced from 5
                this.maxHealth = 4;
                this.points = 500;
                this.color = '#cc00ff';
                break;

            default:
                this.setupTypeProperties.call(this, 1);
        }
    }

    update(canvasWidth) {
        // Sine wave movement
        this.time += this.frequency;
        this.x = this.initialX + Math.sin(this.time) * this.amplitude;
        this.y += this.speedY;

        // Keep within bounds
        if (this.x < 0) {
            this.x = 0;
            this.initialX = this.amplitude;
        } else if (this.x + this.width > canvasWidth) {
            this.x = canvasWidth - this.width;
            this.initialX = canvasWidth - this.width - this.amplitude;
        }

        // Update animation
        this.frameTimer++;
        if (this.frameTimer >= this.frameDelay) {
            this.frameTimer = 0;
            this.frameIndex = (this.frameIndex + 1) % this.frames.length;
        }

        // Update shooting timer
        this.shootTimer++;

        // Update hit flash
        if (this.hitFlashTimer > 0) {
            this.hitFlashTimer--;
        }
    }

    draw(ctx) {
        const img = this.imageLoader.get(this.frames[this.frameIndex]);

        ctx.save();

        // Hit flash effect
        if (this.hitFlashTimer > 0) {
            ctx.globalCompositeOperation = 'lighter';
            ctx.shadowBlur = 20;
            ctx.shadowColor = '#ffffff';
        } else {
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
        }

        if (img) {
            ctx.drawImage(img, this.x, this.y, this.width, this.height);
        } else {
            // Fallback rendering
            ctx.fillStyle = this.color;
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }

        // Draw health bar for enemies with more than 1 HP
        if (this.maxHealth > 1) {
            this.drawHealthBar(ctx);
        }

        ctx.restore();
    }

    drawHealthBar(ctx) {
        const barWidth = this.width;
        const barHeight = 4;
        const healthPercent = this.health / this.maxHealth;
        const barY = this.y - 10;

        // Background
        ctx.fillStyle = 'rgba(255, 0, 0, 0.5)';
        ctx.fillRect(this.x, barY, barWidth, barHeight);

        // Health
        const healthColor = healthPercent > 0.5 ? '#00ff00' : healthPercent > 0.25 ? '#ffff00' : '#ff0000';
        ctx.fillStyle = healthColor;
        ctx.fillRect(this.x, barY, barWidth * healthPercent, barHeight);

        // Border
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.strokeRect(this.x, barY, barWidth, barHeight);
    }

    shouldShoot() {
        if (this.canShoot && this.shootTimer >= this.shootDelay) {
            this.shootTimer = 0;
            this.shootDelay = randomInt(this.shootDelay * 0.8, this.shootDelay * 1.5);
            return true;
        }
        return false;
    }

    takeDamage(amount = 1) {
        this.health -= amount;
        this.hitFlashTimer = 5;

        if (this.health <= 0) {
            this.isDestroyed = true;
            return true;
        }
        return false;
    }

    isOffScreen(canvasHeight) {
        return this.y > canvasHeight + this.height;
    }

    getBounds() {
        const padding = 4;
        return {
            x: this.x + padding,
            y: this.y + padding,
            width: this.width - padding * 2,
            height: this.height - padding * 2
        };
    }

    getCenterX() {
        return this.x + this.width / 2;
    }

    getCenterY() {
        return this.y + this.height / 2;
    }

    // Chance to drop power-up - INCREASED!
    shouldDropPowerUp() {
        return Math.random() < 0.35; // 35% chance (was 15%)
    }
}
