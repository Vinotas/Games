// Power-up system for Milestone 2

class PowerUp {
    constructor(x, y, type, imageLoader) {
        this.x = x;
        this.y = y;
        this.width = 24;
        this.height = 24;
        this.type = type;
        this.imageLoader = imageLoader;
        this.speedY = 2;

        // Animation
        this.rotation = 0;
        this.rotationSpeed = 0.05;
        this.pulseScale = 1;
        this.pulseDirection = 1;

        // Color based on type
        this.color = this.getColorForType();
    }

    getColorForType() {
        switch(this.type) {
            case PowerUpType.SPREAD_SHOT: return '#00aaff'; // Blue
            case PowerUpType.PULSE_LASER: return '#ffff00'; // Yellow
            case PowerUpType.CHARGED_SHOT: return '#ff6600'; // Red-Orange
            case PowerUpType.SHIELD: return '#00ffff'; // Cyan
            case PowerUpType.HEALTH: return '#ff00ff'; // Magenta
            case PowerUpType.HEALTH_MAX: return '#ff0099'; // Hot Pink
            case PowerUpType.SHOT_SPEED: return '#00ff00'; // Green
            case PowerUpType.TIME_SLOW: return '#9900ff'; // Purple
            default: return '#ffffff';
        }
    }

    getSymbol() {
        switch(this.type) {
            case PowerUpType.SPREAD_SHOT: return '⚡';
            case PowerUpType.PULSE_LASER: return '◆';
            case PowerUpType.CHARGED_SHOT: return '●';
            case PowerUpType.SHIELD: return '⬡';
            case PowerUpType.HEALTH: return '❤';
            case PowerUpType.HEALTH_MAX: return '♥'; // Solid heart
            case PowerUpType.SHOT_SPEED: return '↑'; // Up arrow
            case PowerUpType.TIME_SLOW: return '◐'; // Half circle
            default: return '?';
        }
    }

    update() {
        this.y += this.speedY;

        // Rotation animation
        this.rotation += this.rotationSpeed;

        // Pulse animation
        this.pulseScale += 0.02 * this.pulseDirection;
        if (this.pulseScale >= 1.2 || this.pulseScale <= 0.8) {
            this.pulseDirection *= -1;
        }
    }

    draw(ctx) {
        ctx.save();

        // Move to center point
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        ctx.rotate(this.rotation);
        ctx.scale(this.pulseScale, this.pulseScale);

        // Draw glow
        ctx.shadowBlur = 20;
        ctx.shadowColor = this.color;

        // Draw gem shape (diamond)
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 2);
        ctx.lineTo(this.width / 2, 0);
        ctx.lineTo(0, this.height / 2);
        ctx.lineTo(-this.width / 2, 0);
        ctx.closePath();
        ctx.fill();

        // Draw outline
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw symbol
        ctx.fillStyle = '#ffffff';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.getSymbol(), 0, 0);

        ctx.restore();
    }

    isOffScreen(canvasHeight) {
        return this.y > canvasHeight + this.height;
    }

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
}
