// Player class - Fighter plane pointing upward (Milestone 2)

class Player {
    constructor(x, y, imageLoader) {
        this.x = x;
        this.y = y;
        this.width = 48;
        this.height = 48;
        this.imageLoader = imageLoader;
        this.speed = 6.9; // Increased by 15% from 6.0

        // Static ship frame - rotated to point up at enemies
        this.frameIndex = 0;
        this.frameTimer = 0;
        this.frameDelay = 4;
        this.frames = ['ship1']; // Single frame, no spinning animation

        // Shooting
        this.canShoot = true;
        this.shootCooldown = 12;
        this.shootTimer = 0;

        // Health system
        this.health = 5;
        this.maxHealth = 5;

        // Booster effects
        this.shotSpeedBoost = 1.0; // Multiplier for shot speed
        this.shotSpeedBoostTimer = 0;
        this.shotSpeedBoostDuration = 600; // 10 seconds

        // Lives and invincibility
        this.lives = 3;
        this.maxLives = 3;
        this.invincible = false;
        this.invincibleTimer = 0;
        this.invincibleDuration = 90; // Reduced from 120 for faster gameplay

        // Shield
        this.hasShield = false;
        this.shieldHits = 0;
        this.maxShieldHits = 3;

        // Visual effects
        this.glowIntensity = 0;
        this.glowDirection = 1;

        // Weapon manager
        this.weaponManager = null;
    }

    setWeaponManager(weaponManager) {
        this.weaponManager = weaponManager;
    }

    update(keys, canvasWidth, canvasHeight) {
        // Movement
        if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
            this.x -= this.speed;
        }
        if (keys['ArrowRight'] || keys['d'] || keys['D']) {
            this.x += this.speed;
        }
        if (keys['ArrowUp'] || keys['w'] || keys['W']) {
            this.y -= this.speed;
        }
        if (keys['ArrowDown'] || keys['s'] || keys['S']) {
            this.y += this.speed;
        }

        // Keep player on screen
        this.x = clamp(this.x, 0, canvasWidth - this.width);
        this.y = clamp(this.y, 0, canvasHeight - this.height);

        // No animation - keep static frame pointing upward
        // this.frameTimer++;
        // if (this.frameTimer >= this.frameDelay) {
        //     this.frameTimer = 0;
        //     this.frameIndex = (this.frameIndex + 1) % this.frames.length;
        // }

        // Update shooting cooldown
        if (!this.canShoot) {
            this.shootTimer++;
            const cooldown = this.weaponManager ? this.weaponManager.getCooldown() : this.shootCooldown;
            if (this.shootTimer >= cooldown) {
                this.canShoot = true;
                this.shootTimer = 0;
            }
        }

        // Update invincibility
        if (this.invincible) {
            this.invincibleTimer++;
            if (this.invincibleTimer >= this.invincibleDuration) {
                this.invincible = false;
                this.invincibleTimer = 0;
            }
        }

        // Update shot speed boost
        if (this.shotSpeedBoostTimer > 0) {
            this.shotSpeedBoostTimer--;
            if (this.shotSpeedBoostTimer <= 0) {
                this.shotSpeedBoost = 1.0; // Reset to normal
            }
        }

        // Update glow effect
        this.glowIntensity += 0.05 * this.glowDirection;
        if (this.glowIntensity >= 1 || this.glowIntensity <= 0) {
            this.glowDirection *= -1;
        }
    }

    draw(ctx) {
        // Flicker effect when invincible
        if (this.invincible && Math.floor(this.invincibleTimer / 8) % 2 === 0) {
            return;
        }

        const img = this.imageLoader.get(this.frames[this.frameIndex]);

        ctx.save();

        // Draw shield if active
        if (this.hasShield) {
            const shieldAlpha = 0.3 + Math.sin(Date.now() * 0.005) * 0.2;
            ctx.globalAlpha = shieldAlpha;
            ctx.strokeStyle = '#00ffff';
            ctx.lineWidth = 3;
            ctx.shadowBlur = 20;
            ctx.shadowColor = '#00ffff';
            ctx.beginPath();
            ctx.arc(this.x + this.width / 2, this.y + this.height / 2, this.width * 0.7, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
        }

        if (img) {
            // Glow effect
            const glowAmount = 15 + this.glowIntensity * 10;
            ctx.shadowBlur = glowAmount;
            ctx.shadowColor = '#00ff00';

            // Draw ship rotated to point up (ship sprites are horizontal)
            ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
            ctx.rotate(-Math.PI / 2); // Rotate 90 degrees counterclockwise to point up
            ctx.drawImage(img, -this.width / 2, -this.height / 2, this.width, this.height);
        } else {
            // Fallback rendering
            ctx.fillStyle = '#00ff00';
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#00ff00';

            // Draw triangle pointing up
            ctx.beginPath();
            ctx.moveTo(this.x + this.width / 2, this.y);
            ctx.lineTo(this.x + this.width, this.y + this.height);
            ctx.lineTo(this.x, this.y + this.height);
            ctx.closePath();
            ctx.fill();
        }

        ctx.restore();
    }

    shoot() {
        if (this.canShoot) {
            this.canShoot = false;
            return true;
        }
        return false;
    }

    takeDamage(amount = 1) {
        // Check shield first
        if (this.hasShield) {
            this.shieldHits++;
            if (this.shieldHits >= this.maxShieldHits) {
                this.hasShield = false;
                this.shieldHits = 0;
            }
            return true; // Took damage but shield absorbed it
        }

        if (!this.invincible) {
            this.health -= amount;
            this.invincible = true;
            this.invincibleTimer = 0;

            // If health depleted, lose a life and reset health
            if (this.health <= 0) {
                this.lives--;
                this.health = this.maxHealth;
            }
            return true;
        }
        return false;
    }

    heal(amount = 2) {
        if (this.health < this.maxHealth) {
            this.health = Math.min(this.health + amount, this.maxHealth);
            return true;
        }
        return false;
    }

    activateShield() {
        this.hasShield = true;
        this.shieldHits = 0;
    }

    increaseMaxHealth() {
        // Increase max health by 1 (up to 10)
        if (this.maxHealth < 10) {
            this.maxHealth++;
            this.health = this.maxHealth; // Fill to new max
            return true;
        }
        return false;
    }

    activateShotSpeedBoost() {
        this.shotSpeedBoost = 1.1; // 10% faster shots
        this.shotSpeedBoostTimer = this.shotSpeedBoostDuration;
    }

    getShotSpeedMultiplier() {
        return this.shotSpeedBoost;
    }

    isAlive() {
        return this.lives > 0;
    }

    getBounds() {
        const padding = 6;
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

    reset(x, y) {
        this.x = x;
        this.y = y;
        this.lives = this.maxLives;
        this.invincible = true;
        this.invincibleTimer = 0;
        this.canShoot = true;
        this.shootTimer = 0;
        this.hasShield = false;
        this.shieldHits = 0;
    }
}
