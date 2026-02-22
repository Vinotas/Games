// Projectile class for different weapon types (Milestone 2)

class Projectile {
    constructor(x, y, speedY, imageLoader, isPlayerProjectile = true, weaponType = 'bolt', angle = 0, damage = 1) {
        this.x = x;
        this.y = y;
        this.speedY = speedY;
        this.speedX = Math.sin(angle) * Math.abs(speedY);
        this.imageLoader = imageLoader;
        this.isPlayerProjectile = isPlayerProjectile;
        this.weaponType = weaponType;
        this.damage = damage;

        // Size based on weapon type
        this.setupWeaponProperties();

        // Rotation
        this.rotation = isPlayerProjectile ? 0 : Math.PI;
        if (angle !== 0) {
            this.rotation = angle;
        }

        // Visual effects
        this.glowIntensity = 0;
        this.glowDirection = 1;
    }

    setupWeaponProperties() {
        switch(this.weaponType) {
            case 'bolt':
                this.width = 12;
                this.height = 24;
                this.frameDelay = 4;
                this.frames = ['bolt1', 'bolt2', 'bolt3', 'bolt4'];
                this.color = this.isPlayerProjectile ? '#00ff00' : '#ff0000';
                break;

            case 'bossbolt':
                this.width = 16;
                this.height = 28;
                this.frameDelay = 3;
                this.frames = ['bossbolt1', 'bossbolt2'];
                this.color = '#ff3300';
                break;

            case 'spread':
                this.width = 10;
                this.height = 20;
                this.frameDelay = 3;
                this.frames = ['spread1', 'spread2', 'spread3', 'spread4'];
                this.color = '#00aaff';
                break;

            case 'pulse':
                this.width = 8;
                this.height = 16;
                this.frameDelay = 2;
                this.frames = ['pulse1', 'pulse2', 'pulse3', 'pulse4'];
                this.color = '#ffff00';
                break;

            case 'charged':
                this.width = 16;
                this.height = 32;
                this.frameDelay = 3;
                this.frames = ['charged1', 'charged2', 'charged3', 'charged4', 'charged5'];
                this.color = '#ff6600';
                break;

            default:
                this.width = 12;
                this.height = 24;
                this.frameDelay = 4;
                this.frames = ['bolt1', 'bolt2', 'bolt3', 'bolt4'];
                this.color = '#00ff00';
        }

        this.frameIndex = 0;
        this.frameTimer = 0;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Update animation
        this.frameTimer++;
        if (this.frameTimer >= this.frameDelay) {
            this.frameTimer = 0;
            this.frameIndex = (this.frameIndex + 1) % this.frames.length;
        }

        // Update glow effect
        this.glowIntensity += 0.1 * this.glowDirection;
        if (this.glowIntensity >= 1 || this.glowIntensity <= 0) {
            this.glowDirection *= -1;
        }
    }

    draw(ctx) {
        const img = this.imageLoader.get(this.frames[this.frameIndex]);

        ctx.save();

        // Glow effect
        const glowColor = this.color;
        ctx.shadowBlur = 15 + this.glowIntensity * 10;
        ctx.shadowColor = glowColor;

        if (img) {
            // Draw projectile
            ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
            ctx.rotate(this.rotation);
            ctx.drawImage(img, -this.width / 2, -this.height / 2, this.width, this.height);
        } else {
            // Fallback rendering
            ctx.fillStyle = this.color;
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }

        ctx.restore();
    }

    isOffScreen(canvasHeight, canvasWidth) {
        return this.y < -this.height ||
               this.y > canvasHeight + this.height ||
               this.x < -this.width ||
               this.x > canvasWidth + this.width;
    }

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }

    getDamage() {
        return this.damage;
    }
}
