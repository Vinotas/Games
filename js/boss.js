// Boss class for epic boss battles (Milestone 3)

class Boss {
    constructor(x, y, imageLoader, wave) {
        this.x = x;
        this.y = y;
        this.imageLoader = imageLoader;
        this.wave = wave;

        // Determine boss type (1st, 2nd, 3rd, etc.)
        this.bossNumber = Math.floor(wave / 3);
        this.bossType = this.getBossType();

        // Boss properties scale with wave (MUCH EASIER NOW!)
        this.width = 120;
        this.height = 120;
        this.baseHP = 21; // Reduced by 15% from 25 -> 21
        this.health = this.baseHP + (wave - 3) * 12; // +12 HP per boss wave (reduced by 15% from 14)
        this.maxHealth = this.health;
        this.points = 5000 + (wave - 3) * 2000;

        // Movement
        this.speedX = 0;
        this.speedY = 2.0; // Faster entrance (increased from 0.3 so boss is vulnerable sooner)
        this.targetY = 80; // Stop position
        this.hasEntered = false;
        this.movementPattern = 'sine';
        this.time = 0;
        this.frequency = 0.01;
        this.amplitude = 100;
        this.centerX = x;

        // Animation - set by boss type
        this.frameIndex = 0;
        this.frameTimer = 0;
        this.frameDelay = 8;
        this.frames = []; // Will be set by setupBossAbilities()

        // Shooting patterns - vary by boss type
        this.shootTimer = 0;
        this.rayTimer = 0;
        this.isChargingRay = false;
        this.rayChargeTimer = 0;
        this.raySweepAngle = -Math.PI / 5.71; // Reduced from -π/4 (30% narrower starting angle)
        this.isFiringRay = false;

        // Set attack speeds based on boss type
        this.setupBossAbilities();

        // Phase system
        this.phase = 1;
        this.updatePhase();

        // Visual effects
        this.hitFlashTimer = 0;
        this.isDestroyed = false;
        this.entranceComplete = false;

        // Minion spawning
        this.minionSpawnTimer = 0;
        this.minionSpawnDelay = 240; // 4 seconds (was 3)
        this.canSpawnMinions = false;

        // Special abilities per boss type
        this.hasShield = false;
        this.shieldHealth = 0;
        this.maxShieldHealth = 0;
    }

    getBossType() {
        // Determine boss variant based on boss number
        switch(this.bossNumber) {
            case 1: return 'standard';      // Wave 3 - Basic attacks
            case 2: return 'aggressive';    // Wave 6 - Fast & aggressive
            case 3: return 'shielded';      // Wave 9 - Has shield phases
            default: return 'ultimate';     // Wave 12+ - All abilities
        }
    }

    setupBossAbilities() {
        switch(this.bossType) {
            case 'standard':
                // Wave 3 Boss - Red Command Ship
                this.frames = ['boss1_1', 'boss1_2', 'boss1_3', 'boss1_4', 'boss1_5'];
                this.frameDelay = 8;
                this.width = 120;
                this.height = 120;
                this.boltShootDelay = 60;
                this.rayShootDelay = 360;
                this.rayChargeTime = 90;
                this.raySweepSpeed = 0.028;
                this.rayDuration = 100;
                this.color = '#ff0000'; // Red
                break;

            case 'aggressive':
                // Wave 6 Boss - Orange Heavy Cruiser (vehicle 2 scaled up)
                this.frames = ['boss2_1']; // Single sprite
                this.frameDelay = 8;
                this.width = 150; // Much larger to be distinct
                this.height = 150;
                this.boltShootDelay = 55;
                this.rayShootDelay = 350;
                this.rayChargeTime = 85;
                this.raySweepSpeed = 0.0315;
                this.rayDuration = 105;
                this.color = '#ff6600'; // Orange
                break;

            case 'shielded':
                // Wave 9 Boss - Purple Advanced Cruiser (vehicle 3 scaled up)
                this.frames = ['boss3_1', 'boss3_2', 'boss3_3'];
                this.frameDelay = 10;
                this.width = 180; // Even larger
                this.height = 180;
                this.boltShootDelay = 50;
                this.rayShootDelay = 330;
                this.rayChargeTime = 75;
                this.raySweepSpeed = 0.035;
                this.rayDuration = 110;
                this.hasShield = true;
                this.shieldHealth = 15;
                this.maxShieldHealth = 15;
                this.color = '#9900ff'; // Purple
                break;

            case 'ultimate':
                // Wave 12+ Boss - Gold Elite Fighter (vehicle 1 scaled way up)
                this.frames = ['boss4_1', 'boss4_2', 'boss4_3'];
                this.frameDelay = 6;
                this.width = 200; // Largest boss
                this.height = 200;
                this.boltShootDelay = 35;
                this.rayShootDelay = 270;
                this.rayChargeTime = 50;
                this.raySweepSpeed = 0.049;
                this.rayDuration = 130;
                this.hasShield = true;
                this.shieldHealth = 20;
                this.maxShieldHealth = 20;
                this.minionSpawnDelay = 180;
                this.color = '#ffff00'; // Yellow/Gold
                break;
        }
    }

    updatePhase() {
        const healthPercent = this.health / this.maxHealth;

        if (healthPercent > 0.7) {
            this.phase = 1;
            this.movementPattern = 'sine';
            this.frequency = 0.01;
            this.canSpawnMinions = false;
        } else if (healthPercent > 0.4) {
            this.phase = 2;
            this.movementPattern = 'figure8';
            this.frequency = 0.015;
            this.boltShootDelay = 50; // Slower (was 30)
            this.canSpawnMinions = false;
        } else {
            this.phase = 3;
            this.movementPattern = 'aggressive';
            this.frequency = 0.02;
            this.boltShootDelay = 40; // Slower (was 25)
            this.rayShootDelay = 300; // Less frequent (was 180)
            this.canSpawnMinions = true;
        }
    }

    update(canvasWidth) {
        // Entrance animation
        if (!this.entranceComplete) {
            this.y += this.speedY;
            if (this.y >= this.targetY) {
                this.y = this.targetY;
                this.entranceComplete = true;
            }
            return;
        }

        // Movement patterns
        this.time += this.frequency;
        switch (this.movementPattern) {
            case 'sine':
                this.x = this.centerX + Math.sin(this.time) * this.amplitude;
                break;
            case 'figure8':
                this.x = this.centerX + Math.sin(this.time) * this.amplitude;
                this.y = this.targetY + Math.sin(this.time * 2) * 30;
                break;
            case 'aggressive':
                this.x = this.centerX + Math.sin(this.time) * this.amplitude * 1.2;
                this.y = this.targetY + Math.sin(this.time * 3) * 40;
                break;
        }

        // Keep within bounds
        this.x = clamp(this.x, 0, canvasWidth - this.width);

        // Animation
        this.frameTimer++;
        if (this.frameTimer >= this.frameDelay) {
            this.frameTimer = 0;
            this.frameIndex = (this.frameIndex + 1) % this.frames.length;
        }

        // Update shooting timers
        this.shootTimer++;
        this.rayTimer++;

        // Ray attack charging
        if (!this.isChargingRay && !this.isFiringRay && this.rayTimer >= this.rayShootDelay) {
            this.isChargingRay = true;
            this.rayChargeTimer = 0;
            this.rayTimer = 0;
        }

        if (this.isChargingRay) {
            this.rayChargeTimer++;
            if (this.rayChargeTimer >= this.rayChargeTime) {
                this.isChargingRay = false;
                this.isFiringRay = true;
                this.rayTimer = 0;
                this.raySweepAngle = -Math.PI / 5.71; // Reduced from -π/4 (30% narrower)
            }
        }

        if (this.isFiringRay) {
            this.rayTimer++;
            this.raySweepAngle += this.raySweepSpeed;
            if (this.rayTimer >= this.rayDuration) {
                this.isFiringRay = false;
                this.rayTimer = 0;
            }
        }

        // Minion spawning timer
        if (this.canSpawnMinions) {
            this.minionSpawnTimer++;
        }

        // Hit flash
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
            ctx.shadowBlur = 30;
            ctx.shadowColor = '#ffffff';
        } else {
            ctx.shadowBlur = 20;
            ctx.shadowColor = '#ff0000';
        }

        // Ray charging warning
        if (this.isChargingRay) {
            this.drawRayWarning(ctx);
        }

        // Ray attack
        if (this.isFiringRay) {
            this.drawRayAttack(ctx);
        }

        // Draw boss
        if (img) {
            ctx.drawImage(img, this.x, this.y, this.width, this.height);
        } else {
            // Fallback
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }

        // Draw shield if active
        if (this.hasShield && this.shieldHealth > 0) {
            this.drawShield(ctx);
        }

        // Draw health bar
        this.drawHealthBar(ctx);

        // Draw phase indicator
        this.drawPhaseIndicator(ctx);

        ctx.restore();
    }

    drawHealthBar(ctx) {
        const barWidth = this.width;
        const barHeight = 8;
        const healthPercent = this.health / this.maxHealth;
        let barY = this.y - 20;

        // Draw shield bar if active
        if (this.hasShield && this.shieldHealth > 0) {
            const shieldPercent = this.shieldHealth / this.maxShieldHealth;
            const shieldBarY = barY - 12;

            // Shield background
            ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
            ctx.fillRect(this.x - 5, shieldBarY - 5, barWidth + 10, barHeight + 10);

            // Shield bar
            ctx.fillStyle = '#00aaff';
            ctx.fillRect(this.x, shieldBarY, barWidth * shieldPercent, barHeight);

            // Border
            ctx.strokeStyle = '#00ffff';
            ctx.lineWidth = 2;
            ctx.strokeRect(this.x, shieldBarY, barWidth, barHeight);

            // Shield text
            ctx.fillStyle = '#00ffff';
            ctx.font = 'bold 10px "Courier New"';
            ctx.textAlign = 'center';
            ctx.fillText(`SHIELD: ${Math.ceil(this.shieldHealth)}`, this.x + barWidth / 2, shieldBarY - 6);
        }

        // Health bar background
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(this.x - 5, barY - 5, barWidth + 10, barHeight + 10);

        // Red background
        ctx.fillStyle = '#ff0000';
        ctx.fillRect(this.x, barY, barWidth, barHeight);

        // Health
        let healthColor;
        if (healthPercent > 0.7) healthColor = '#ffff00';
        else if (healthPercent > 0.4) healthColor = '#ff9900';
        else healthColor = '#ff0000';

        ctx.fillStyle = healthColor;
        ctx.fillRect(this.x, barY, barWidth * healthPercent, barHeight);

        // Border
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.strokeRect(this.x, barY, barWidth, barHeight);

        // Boss name and HP text
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px "Courier New"';
        ctx.textAlign = 'center';
        const bossName = this.bossType.toUpperCase();
        ctx.fillText(`${bossName} BOSS - HP: ${Math.ceil(this.health)}/${this.maxHealth}`,
            this.x + barWidth / 2, barY - 8);
    }

    drawPhaseIndicator(ctx) {
        if (!this.entranceComplete) return;

        const colors = ['#ffff00', '#ff9900', '#ff0000'];
        ctx.fillStyle = colors[this.phase - 1];
        ctx.font = 'bold 10px "Courier New"';
        ctx.textAlign = 'center';
        ctx.fillText(`PHASE ${this.phase}`, this.x + this.width / 2, this.y + this.height + 15);
    }

    drawShield(ctx) {
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        const radius = this.width / 2 + 15;
        const shieldPercent = this.shieldHealth / this.maxShieldHealth;

        ctx.save();

        // Shield bubble
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);

        // Shield gradient
        const gradient = ctx.createRadialGradient(centerX, centerY, radius * 0.7, centerX, centerY, radius);
        gradient.addColorStop(0, 'rgba(0, 200, 255, 0)');
        gradient.addColorStop(0.7, `rgba(0, 200, 255, ${0.2 * shieldPercent})`);
        gradient.addColorStop(1, `rgba(0, 255, 255, ${0.4 * shieldPercent})`);

        ctx.fillStyle = gradient;
        ctx.fill();

        // Shield outline
        ctx.strokeStyle = `rgba(0, 255, 255, ${0.6 * shieldPercent})`;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Shield shimmer effect (animated)
        const shimmer = Math.sin(Date.now() * 0.003) * 0.3 + 0.7;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.3 * shimmer * shieldPercent})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.restore();
    }

    drawRayWarning(ctx) {
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        const alpha = (this.rayChargeTimer / this.rayChargeTime) * 0.5;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#ff0000';
        ctx.lineWidth = 3;
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#ff0000';

        // Draw warning lines (30% narrower range)
        for (let angle = -Math.PI / 5.71; angle <= Math.PI / 5.71; angle += Math.PI / 11.42) {
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            const endX = centerX + Math.cos(angle + Math.PI / 2) * 600;
            const endY = centerY + Math.sin(angle + Math.PI / 2) * 600;
            ctx.lineTo(endX, endY);
            ctx.stroke();
        }

        ctx.restore();
    }

    drawRayAttack(ctx) {
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;

        ctx.save();

        // Main beam
        ctx.strokeStyle = '#ff0000';
        ctx.lineWidth = 40;
        ctx.shadowBlur = 30;
        ctx.shadowColor = '#ff0000';
        ctx.globalAlpha = 0.8;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        const endX = centerX + Math.cos(this.raySweepAngle + Math.PI / 2) * 800;
        const endY = centerY + Math.sin(this.raySweepAngle + Math.PI / 2) * 800;
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Inner beam
        ctx.strokeStyle = '#ffff00';
        ctx.lineWidth = 20;
        ctx.shadowBlur = 40;
        ctx.shadowColor = '#ffff00';

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        ctx.restore();
    }

    shouldShootBolt() {
        if (!this.entranceComplete || this.isFiringRay) return false;

        if (this.shootTimer >= this.boltShootDelay) {
            this.shootTimer = 0;
            return true;
        }
        return false;
    }

    shouldSpawnMinion() {
        if (!this.canSpawnMinions || !this.entranceComplete) return false;

        if (this.minionSpawnTimer >= this.minionSpawnDelay) {
            this.minionSpawnTimer = 0;
            return true;
        }
        return false;
    }

    takeDamage(amount = 1) {
        const previousPhase = this.phase;

        // Check shield first (for shielded and ultimate bosses)
        if (this.hasShield && this.shieldHealth > 0) {
            this.shieldHealth -= amount;
            this.hitFlashTimer = 5;

            if (this.shieldHealth <= 0) {
                this.hasShield = false; // Shield broken
                return 'shield_broken';
            }
            return 'shield_hit';
        }

        // Damage boss health
        this.health -= amount;
        this.hitFlashTimer = 5;

        this.updatePhase();

        // Phase transition effect
        if (this.phase !== previousPhase) {
            return 'phase_change';
        }

        if (this.health <= 0) {
            this.isDestroyed = true;
            return 'destroyed';
        }

        return 'hit';
    }

    getCenterX() {
        return this.x + this.width / 2;
    }

    getCenterY() {
        return this.y + this.height / 2;
    }

    getBounds() {
        const padding = 10;
        return {
            x: this.x + padding,
            y: this.y + padding,
            width: this.width - padding * 2,
            height: this.height - padding * 2
        };
    }

    getRayBounds() {
        if (!this.isFiringRay) return null;

        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        const rayLength = 800;
        const rayWidth = 40;

        // Approximate ray as a rectangle
        const angle = this.raySweepAngle + Math.PI / 2;
        const endX = centerX + Math.cos(angle) * rayLength;
        const endY = centerY + Math.sin(angle) * rayLength;

        // Return multiple segments for better collision
        const segments = [];
        const numSegments = 10;
        for (let i = 0; i < numSegments; i++) {
            const t = i / numSegments;
            const x = centerX + (endX - centerX) * t;
            const y = centerY + (endY - centerY) * t;
            segments.push({
                x: x - rayWidth / 2,
                y: y - rayWidth / 2,
                width: rayWidth,
                height: rayWidth
            });
        }

        return segments;
    }

    isActive() {
        return this.entranceComplete && !this.isDestroyed;
    }
}
