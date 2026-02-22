// Utility functions and image loader for Milestone 2

class ImageLoader {
    constructor() {
        this.images = {};
        this.basePath = 'Legacy Collection/Assets/';
        this.totalImages = 0;
        this.loadedImages = 0;
    }

    loadImage(key, path) {
        this.totalImages++;
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                this.images[key] = img;
                this.loadedImages++;
                resolve(img);
            };
            img.onerror = () => {
                console.error(`Failed to load image: ${path}`);
                this.loadedImages++;
                reject(new Error(`Failed to load: ${path}`));
            };
            img.src = this.basePath + path;
        });
    }

    async loadAllImages(onProgress) {
        const imagesToLoad = [
            // Player ship - Fast fighter (5 frames) - will be rotated to point up
            { key: 'ship1', path: 'Misc/Warped Fast Ship Files/Sprites/ship-sprites/ship-01.png' },
            { key: 'ship2', path: 'Misc/Warped Fast Ship Files/Sprites/ship-sprites/ship-02.png' },
            { key: 'ship3', path: 'Misc/Warped Fast Ship Files/Sprites/ship-sprites/ship-03.png' },
            { key: 'ship4', path: 'Misc/Warped Fast Ship Files/Sprites/ship-sprites/ship-04.png' },
            { key: 'ship5', path: 'Misc/Warped Fast Ship Files/Sprites/ship-sprites/ship-05.png' },

            // Enemy Type 1: Light Fighter Ship (3 frames)
            { key: 'enemy1_1', path: 'Misc/Warped Vehicles Files/vehicle 1/Sprites/vehicle-1.png' },
            { key: 'enemy1_2', path: 'Misc/Warped Vehicles Files/vehicle 1/Sprites/vehicle-2.png' },
            { key: 'enemy1_3', path: 'Misc/Warped Vehicles Files/vehicle 1/Sprites/vehicle-3.png' },

            // Enemy Type 2: Medium Fighter Ship (1 frame static)
            { key: 'enemy2_1', path: 'Misc/Warped Vehicles Files/vehicle 2/vehicle-2.png' },

            // Enemy Type 3: Heavy Cruiser - mini-boss (3 frames)
            { key: 'enemy3_1', path: 'Misc/Warped Vehicles Files/vehicle 3/Sprites/vehicle-3.png' },
            { key: 'enemy3_2', path: 'Misc/Warped Vehicles Files/vehicle 3/Sprites/vehicle-4.png' },
            { key: 'enemy3_3', path: 'Misc/Warped Vehicles Files/vehicle 3/Sprites/vehicle-5.png' },

            // Weapon: Bolt projectile (4 frames)
            { key: 'bolt1', path: 'Misc/Warped shooting fx/Bolt/Sprites/bolt1.png' },
            { key: 'bolt2', path: 'Misc/Warped shooting fx/Bolt/Sprites/bolt2.png' },
            { key: 'bolt3', path: 'Misc/Warped shooting fx/Bolt/Sprites/bolt3.png' },
            { key: 'bolt4', path: 'Misc/Warped shooting fx/Bolt/Sprites/bolt4.png' },

            // Weapon: Spread shot (4 frames)
            { key: 'spread1', path: 'Misc/Warped shooting fx/crossed/Sprites/crossed1.png' },
            { key: 'spread2', path: 'Misc/Warped shooting fx/crossed/Sprites/crossed2.png' },
            { key: 'spread3', path: 'Misc/Warped shooting fx/crossed/Sprites/crossed3.png' },
            { key: 'spread4', path: 'Misc/Warped shooting fx/crossed/Sprites/crossed4.png' },

            // Weapon: Pulse laser (4 frames)
            { key: 'pulse1', path: 'Misc/Warped shooting fx/Pulse/Sprites/pulse1.png' },
            { key: 'pulse2', path: 'Misc/Warped shooting fx/Pulse/Sprites/pulse2.png' },
            { key: 'pulse3', path: 'Misc/Warped shooting fx/Pulse/Sprites/pulse3.png' },
            { key: 'pulse4', path: 'Misc/Warped shooting fx/Pulse/Sprites/pulse4.png' },

            // Weapon: Charged shot (5 frames)
            { key: 'charged1', path: 'Misc/Warped shooting fx/charged/Sprites/charged1.png' },
            { key: 'charged2', path: 'Misc/Warped shooting fx/charged/Sprites/charged2.png' },
            { key: 'charged3', path: 'Misc/Warped shooting fx/charged/Sprites/charged3.png' },
            { key: 'charged4', path: 'Misc/Warped shooting fx/charged/Sprites/charged4.png' },
            { key: 'charged5', path: 'Misc/Warped shooting fx/charged/Sprites/charged5.png' },

            // Power-ups (will extract from spritesheet programmatically)
            { key: 'gems', path: 'Misc/gems/spritesheets/gems-spritesheet.png' },

            // Hit effects (3 frames)
            { key: 'hit1', path: 'Misc/Hit/Sprites/hit1.png' },
            { key: 'hit2', path: 'Misc/Hit/Sprites/hit2.png' },
            { key: 'hit3', path: 'Misc/Hit/Sprites/hit3.png' },

            // Note: Background is now procedurally generated (stars and planets)

            // Boss Type 1: Standard Boss (5 frames) - top-down-boss
            { key: 'boss1_1', path: 'Misc/top-down-boss/PNG/sprites/boss/_0000_Layer-1.png' },
            { key: 'boss1_2', path: 'Misc/top-down-boss/PNG/sprites/boss/_0001_Layer-2.png' },
            { key: 'boss1_3', path: 'Misc/top-down-boss/PNG/sprites/boss/_0002_Layer-3.png' },
            { key: 'boss1_4', path: 'Misc/top-down-boss/PNG/sprites/boss/_0003_Layer-4.png' },
            { key: 'boss1_5', path: 'Misc/top-down-boss/PNG/sprites/boss/_0004_Layer-5.png' },

            // Boss Type 2: Heavy Cruiser Boss (vehicle 2 - scaled up)
            { key: 'boss2_1', path: 'Misc/Warped Vehicles Files/vehicle 2/vehicle-2.png' },

            // Boss Type 3: Advanced Cruiser Boss (vehicle 3 - scaled up, 3 frames)
            { key: 'boss3_1', path: 'Misc/Warped Vehicles Files/vehicle 3/Sprites/vehicle-3.png' },
            { key: 'boss3_2', path: 'Misc/Warped Vehicles Files/vehicle 3/Sprites/vehicle-4.png' },
            { key: 'boss3_3', path: 'Misc/Warped Vehicles Files/vehicle 3/Sprites/vehicle-5.png' },

            // Boss Type 4: Light Fighter Boss (vehicle 1 - scaled up, 3 frames)
            { key: 'boss4_1', path: 'Misc/Warped Vehicles Files/vehicle 1/Sprites/vehicle-1.png' },
            { key: 'boss4_2', path: 'Misc/Warped Vehicles Files/vehicle 1/Sprites/vehicle-2.png' },
            { key: 'boss4_3', path: 'Misc/Warped Vehicles Files/vehicle 1/Sprites/vehicle-3.png' },

            // Boss bolt projectiles (2 frames)
            { key: 'bossbolt1', path: 'Misc/top-down-boss/PNG/sprites/bolt/_0000_Layer-2.png' },
            { key: 'bossbolt2', path: 'Misc/top-down-boss/PNG/sprites/bolt/_0001_Layer-1.png' }
        ];

        const promises = imagesToLoad.map(img => {
            return this.loadImage(img.key, img.path).then(() => {
                if (onProgress) {
                    const progress = (this.loadedImages / this.totalImages) * 100;
                    onProgress(progress, img.key);
                }
            }).catch(err => {
                console.warn(err);
                if (onProgress) {
                    const progress = (this.loadedImages / this.totalImages) * 100;
                    onProgress(progress, img.key);
                }
            });
        });

        try {
            await Promise.all(promises);
            console.log('✅ All images loaded successfully!');
            return true;
        } catch (error) {
            console.error('❌ Error loading images:', error);
            return false;
        }
    }

    get(key) {
        return this.images[key];
    }

    getProgress() {
        return this.totalImages > 0 ? (this.loadedImages / this.totalImages) * 100 : 0;
    }
}

// Collision detection using AABB (Axis-Aligned Bounding Box)
function checkCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

// Random number generators
function random(min, max) {
    return Math.random() * (max - min) + min;
}

function randomInt(min, max) {
    return Math.floor(random(min, max));
}

// Clamp value between min and max
function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

// Distance between two points
function distance(x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
}

// Lerp (linear interpolation)
function lerp(start, end, t) {
    return start + (end - start) * t;
}

// Power-up types
const PowerUpType = {
    SPREAD_SHOT: 'spread',
    PULSE_LASER: 'pulse',
    CHARGED_SHOT: 'charged',
    SHIELD: 'shield',
    HEALTH: 'health',
    HEALTH_MAX: 'health_max',    // Increases max health permanently
    SHOT_SPEED: 'shot_speed',    // Increases player shot speed by 10%
    TIME_SLOW: 'time_slow'       // Slows enemy/boss shots by 10%
};

// Weapon types
const WeaponType = {
    BASIC: 'basic',
    SPREAD: 'spread',
    PULSE: 'pulse',
    CHARGED: 'charged'
};
