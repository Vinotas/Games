// Weapon system for different weapon types (Milestone 2)

class WeaponManager {
    constructor(imageLoader) {
        this.imageLoader = imageLoader;
        this.currentWeapon = WeaponType.BASIC;
        this.weaponDuration = 1200; // 20 seconds at 60fps (increased from 10s)
        this.weaponTimer = 0;
    }

    setWeapon(type) {
        this.currentWeapon = type;
        this.weaponTimer = this.weaponDuration;
    }

    update() {
        if (this.currentWeapon !== WeaponType.BASIC && this.weaponTimer > 0) {
            this.weaponTimer--;
            if (this.weaponTimer <= 0) {
                this.currentWeapon = WeaponType.BASIC;
            }
        }
    }

    getCurrentWeapon() {
        return this.currentWeapon;
    }

    getTimeRemaining() {
        return Math.ceil(this.weaponTimer / 60); // Convert to seconds
    }

    hasSpecialWeapon() {
        return this.currentWeapon !== WeaponType.BASIC && this.weaponTimer > 0;
    }

    // Create projectiles based on current weapon
    createProjectiles(x, y, speedMultiplier = 1.0) {
        const projectiles = [];

        switch(this.currentWeapon) {
            case WeaponType.BASIC:
                // Single shot
                projectiles.push(new Projectile(x, y, -10 * speedMultiplier, this.imageLoader, true, 'bolt'));
                break;

            case WeaponType.SPREAD:
                // Three shots in spread pattern
                projectiles.push(new Projectile(x, y, -10 * speedMultiplier, this.imageLoader, true, 'spread', 0)); // Center
                projectiles.push(new Projectile(x - 10, y, -9 * speedMultiplier, this.imageLoader, true, 'spread', -0.3)); // Left
                projectiles.push(new Projectile(x + 10, y, -9 * speedMultiplier, this.imageLoader, true, 'spread', 0.3)); // Right
                break;

            case WeaponType.PULSE:
                // Rapid fire - smaller, faster shots
                projectiles.push(new Projectile(x - 5, y, -12 * speedMultiplier, this.imageLoader, true, 'pulse'));
                projectiles.push(new Projectile(x + 5, y, -12 * speedMultiplier, this.imageLoader, true, 'pulse'));
                break;

            case WeaponType.CHARGED:
                // Slower but more powerful shot
                projectiles.push(new Projectile(x, y, -8 * speedMultiplier, this.imageLoader, true, 'charged', 0, 2)); // 2x damage
                break;
        }

        return projectiles;
    }

    getCooldown() {
        switch(this.currentWeapon) {
            case WeaponType.BASIC: return 12;
            case WeaponType.SPREAD: return 20;
            case WeaponType.PULSE: return 6; // Rapid fire
            case WeaponType.CHARGED: return 25;
            default: return 12;
        }
    }
}
