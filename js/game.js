// Main game logic for Milestone 2

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.width = 800;
        this.canvas.height = 600;

        this.imageLoader = new ImageLoader();
        this.audioManager = new AudioManager();
        this.storageManager = new StorageManager();
        this.keys = {};

        // Game states: loading, menu, playing, paused, gameover
        this.gameState = 'loading';

        // Game objects
        this.player = null;
        this.weaponManager = null;
        this.boss = null;
        this.enemies = [];
        this.projectiles = [];
        this.enemyProjectiles = [];
        this.powerUps = [];
        this.particleSystem = new ParticleSystem();

        // Game stats
        this.score = 0;
        this.wave = 1;
        this.enemiesPerWave = 8; // Increased from 5 - MORE ENEMIES!
        this.enemiesSpawned = 0;
        this.enemiesDefeated = 0;
        this.spawnTimer = 0;
        this.spawnDelay = 50; // Decreased from 80 - FASTER SPAWNING!

        // Combo system
        this.combo = 1;
        this.maxCombo = 1;
        this.comboTimer = 0;
        this.comboTimeout = 120; // 2 seconds at 60fps

        // Time slow booster
        this.enemyShotSlowMultiplier = 1.0; // 1.0 = normal, 0.9 = 10% slower
        this.timeSlowTimer = 0;
        this.timeSlowDuration = 600; // 10 seconds

        // Background parallax layers
        this.bgLayers = [];

        // Screen shake effect
        this.screenShake = 0;
        this.shakeDecay = 0.9;

        // Wave complete notification
        this.showingWaveComplete = false;
        this.waveCompleteTimer = 0;
        this.waveCompleteDuration = 120;

        // Boss system
        this.isBossWave = false;
        this.bossWarning = false;
        this.bossWarningTimer = 0;
        this.bossWarningDuration = 180; // 3 seconds

        // UI references
        this.loadingScreen = document.getElementById('loading-screen');
        this.loadingProgress = document.getElementById('loading-progress');
        this.loadingText = document.getElementById('loading-text');
        this.startScreen = document.getElementById('start-screen');
        this.gameOverScreen = document.getElementById('game-over-screen');
        this.pauseScreen = document.getElementById('pause-screen');
        this.waveCompleteEl = document.getElementById('wave-complete');
        this.bossWarningEl = document.getElementById('boss-warning');
        this.highScoresScreen = document.getElementById('highscores-screen');
        this.hud = document.getElementById('hud');

        this.setupEventListeners();
        this.init();
    }

    async init() {
        // Load all assets
        const loaded = await this.imageLoader.loadAllImages((progress, imageName) => {
            this.loadingProgress.style.width = `${progress}%`;
            this.loadingText.textContent = `Loading: ${imageName}... ${Math.floor(progress)}%`;
        });

        if (loaded) {
            this.loadingText.textContent = 'Loading complete!';
            setTimeout(() => {
                this.loadingScreen.classList.add('hidden');
                this.startScreen.classList.remove('hidden');
                this.gameState = 'menu';
                this.setupBackground();
                this.startBackgroundLoop();
            }, 500);
        } else {
            this.loadingText.textContent = 'Error loading assets. Please refresh.';
            this.loadingText.style.color = '#ff0000';
        }
    }

    setupBackground() {
        // Create procedural space background with stars and planets
        this.stars = [];
        this.planets = [];

        // Create star field (3 layers for parallax)
        for (let layer = 0; layer < 3; layer++) {
            const starCount = layer === 0 ? 50 : layer === 1 ? 30 : 20;
            const speed = layer === 0 ? 0.5 : layer === 1 ? 1 : 1.5;
            const size = layer === 0 ? 1 : layer === 1 ? 1.5 : 2;

            for (let i = 0; i < starCount; i++) {
                this.stars.push({
                    x: random(0, this.canvas.width),
                    y: random(0, this.canvas.height),
                    size: size,
                    speed: speed,
                    brightness: random(0.3, 1),
                    twinkleSpeed: random(0.01, 0.03),
                    twinklePhase: random(0, Math.PI * 2)
                });
            }
        }

        // Create planets (2-3 distant planets)
        const planetCount = randomInt(2, 4);
        for (let i = 0; i < planetCount; i++) {
            this.planets.push({
                x: random(0, this.canvas.width),
                y: random(0, this.canvas.height),
                size: random(40, 80),
                speed: random(0.1, 0.3),
                color: this.getRandomPlanetColor(),
                glowColor: this.getRandomPlanetGlowColor()
            });
        }
    }

    getRandomPlanetColor() {
        const colors = ['#4a4a8a', '#8a4a4a', '#4a8a4a', '#8a8a4a', '#8a4a8a'];
        return colors[randomInt(0, colors.length)];
    }

    getRandomPlanetGlowColor() {
        const colors = ['#6666ff', '#ff6666', '#66ff66', '#ffff66', '#ff66ff'];
        return colors[randomInt(0, colors.length)];
    }

    setupEventListeners() {
        // Keyboard events
        window.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;

            // Shooting
            if (e.key === ' ' && this.gameState === 'playing') {
                e.preventDefault();
                if (this.player && this.player.shoot()) {
                    this.createPlayerProjectiles();
                    this.audioManager.playSound('shoot');
                }
            }

            // Pause
            if (e.key === 'Escape') {
                if (this.gameState === 'playing') {
                    this.pauseGame();
                } else if (this.gameState === 'paused') {
                    this.resumeGame();
                }
            }

            // Mute
            if (e.key === 'm' || e.key === 'M') {
                const enabled = this.audioManager.toggle();
                console.log(enabled ? 'Sound enabled' : 'Sound muted');
            }

            // Boss Test Button (B key) - Spawn boss immediately
            if (e.key === 'b' || e.key === 'B') {
                if (this.gameState === 'playing' && !this.boss && !this.bossWarning) {
                    console.log('Boss test: Spawning boss immediately!');
                    this.testSpawnBoss();
                }
            }
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });

        // Button events
        document.getElementById('start-btn').addEventListener('click', () => {
            this.audioManager.resume();
            this.startGame();
        });
        document.getElementById('restart-btn').addEventListener('click', () => this.restartGame());
        document.getElementById('menu-btn').addEventListener('click', () => this.backToMenu());
        document.getElementById('resume-btn').addEventListener('click', () => this.resumeGame());
        document.getElementById('quit-btn').addEventListener('click', () => this.backToMenu());
        document.getElementById('highscores-btn').addEventListener('click', () => this.showHighScores());
        document.getElementById('back-btn').addEventListener('click', () => this.hideHighScores());
        document.getElementById('clear-scores-btn').addEventListener('click', () => this.clearHighScores());
    }

    showHighScores() {
        this.startScreen.classList.add('hidden');
        this.highScoresScreen.classList.remove('hidden');
        this.displayHighScores();
    }

    hideHighScores() {
        this.highScoresScreen.classList.add('hidden');
        this.startScreen.classList.remove('hidden');
    }

    displayHighScores() {
        const scores = this.storageManager.getHighScores();
        const listEl = document.getElementById('highscores-list');

        if (scores.length === 0) {
            listEl.innerHTML = '<div class="no-scores">No high scores yet!<br>Be the first to set a record!</div>';
            return;
        }

        let html = '';
        scores.forEach((score, index) => {
            const date = new Date(score.date).toLocaleDateString();
            html += `
                <div class="highscore-entry">
                    <span class="highscore-rank">#${index + 1}</span>
                    <span class="highscore-score">${score.score.toLocaleString()}</span>
                    <span class="highscore-details">Wave ${score.wave} • x${score.combo} combo • ${date}</span>
                </div>
            `;
        });

        listEl.innerHTML = html;
    }

    clearHighScores() {
        if (confirm('Are you sure you want to clear all high scores?')) {
            this.storageManager.clearHighScores();
            this.displayHighScores();
        }
    }

    startGame() {
        this.gameState = 'playing';
        this.startScreen.classList.add('hidden');
        this.hud.classList.remove('hidden');

        // Initialize weapon manager
        this.weaponManager = new WeaponManager(this.imageLoader);

        // Initialize player at bottom center
        this.player = new Player(
            this.canvas.width / 2 - 24,
            this.canvas.height - 100,
            this.imageLoader
        );
        this.player.setWeaponManager(this.weaponManager);

        // Reset game state
        this.score = 0;
        this.wave = 1;
        this.combo = 1;
        this.maxCombo = 1;
        this.comboTimer = 0;
        this.enemiesPerWave = 8; // Increased from 5 - MORE ENEMIES!
        this.enemiesSpawned = 0;
        this.enemiesDefeated = 0;
        this.enemies = [];
        this.boss = null;
        this.projectiles = [];
        this.enemyProjectiles = [];
        this.powerUps = [];
        this.particleSystem.clear();
        this.spawnTimer = 0;
        this.showingWaveComplete = false;
        this.isBossWave = false;
        this.bossWarning = false;

        this.updateHUD();

        if (!this.gameLoopRunning) {
            this.gameLoop();
        }
    }

    restartGame() {
        this.gameOverScreen.classList.add('hidden');
        this.startGame();
    }

    backToMenu() {
        this.gameState = 'menu';
        this.gameOverScreen.classList.add('hidden');
        this.pauseScreen.classList.add('hidden');
        this.hud.classList.add('hidden');
        this.startScreen.classList.remove('hidden');

        // Clear game objects
        this.enemies = [];
        this.boss = null;
        this.projectiles = [];
        this.enemyProjectiles = [];
        this.powerUps = [];
        this.particleSystem.clear();
        this.isBossWave = false;
        this.bossWarning = false;
    }

    pauseGame() {
        if (this.gameState === 'playing') {
            this.gameState = 'paused';
            this.pauseScreen.classList.remove('hidden');
        }
    }

    resumeGame() {
        if (this.gameState === 'paused') {
            this.gameState = 'playing';
            this.pauseScreen.classList.add('hidden');
        }
    }

    startBackgroundLoop() {
        // Animate background even in menu
        const loop = () => {
            if (this.gameState === 'menu') {
                this.updateBackground();
                this.drawBackground();
            }
            requestAnimationFrame(loop);
        };
        loop();
    }

    gameLoop() {
        this.gameLoopRunning = true;

        if (this.gameState === 'playing') {
            this.update();
            this.draw();
        }

        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        // Update background
        this.updateBackground();

        // Update weapon manager
        if (this.weaponManager) {
            this.weaponManager.update();
        }

        // Update player
        if (this.player) {
            this.player.update(this.keys, this.canvas.width, this.canvas.height);

            if (!this.player.isAlive()) {
                this.gameOver();
                return;
            }
        }

        // Boss warning
        if (this.bossWarning) {
            this.bossWarningTimer++;
            if (this.bossWarningTimer >= this.bossWarningDuration) {
                this.bossWarning = false;
                this.bossWarningEl.classList.add('hidden');
                this.spawnBoss();
            }
        }

        // Boss update
        if (this.boss) {
            this.boss.update(this.canvas.width);

            // Boss shooting
            if (this.boss.shouldShootBolt() && this.boss.isActive()) {
                this.createBossProjectile(this.boss);
                this.audioManager.playSound('enemyShoot');
            }

            // Boss minion spawning
            if (this.boss.shouldSpawnMinion()) {
                this.spawnBossMinion();
            }
        }

        // Spawn enemies (not during boss wave)
        if (!this.isBossWave) {
            this.spawnTimer++;
            if (this.spawnTimer >= this.spawnDelay && this.enemiesSpawned < this.enemiesPerWave) {
                this.spawnEnemy();
                this.spawnTimer = 0;
            }
        }

        // Check if wave is complete
        if (!this.isBossWave && this.enemiesDefeated >= this.enemiesPerWave && this.enemies.length === 0 && !this.showingWaveComplete) {
            this.nextWave();
        }

        // Check if boss is defeated
        if (this.isBossWave && this.boss && this.boss.isDestroyed && this.enemies.length === 0 && !this.showingWaveComplete) {
            this.bossDefeated();
        }

        // Update wave complete notification
        if (this.showingWaveComplete) {
            this.waveCompleteTimer++;
            if (this.waveCompleteTimer >= this.waveCompleteDuration) {
                this.showingWaveComplete = false;
                this.waveCompleteEl.classList.add('hidden');
            }
        }

        // Update enemies
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const enemy = this.enemies[i];
            enemy.update(this.canvas.width);

            // Enemy shooting
            if (enemy.shouldShoot() && enemy.y > 50) {
                this.createEnemyProjectile(enemy);
                this.audioManager.playSound('enemyShoot');
            }

            // Remove off-screen enemies
            if (enemy.isOffScreen(this.canvas.height)) {
                this.enemies.splice(i, 1);
                this.enemiesDefeated++;
                this.resetCombo();
            }
        }

        // Update projectiles
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            this.projectiles[i].update();
            if (this.projectiles[i].isOffScreen(this.canvas.height, this.canvas.width)) {
                this.projectiles.splice(i, 1);
            }
        }

        // Update enemy projectiles
        for (let i = this.enemyProjectiles.length - 1; i >= 0; i--) {
            this.enemyProjectiles[i].update();
            if (this.enemyProjectiles[i].isOffScreen(this.canvas.height, this.canvas.width)) {
                this.enemyProjectiles.splice(i, 1);
            }
        }

        // Update power-ups
        for (let i = this.powerUps.length - 1; i >= 0; i--) {
            this.powerUps[i].update();
            if (this.powerUps[i].isOffScreen(this.canvas.height)) {
                this.powerUps.splice(i, 1);
            }
        }

        // Update particles
        this.particleSystem.update();

        // Update combo timer
        if (this.comboTimer > 0) {
            this.comboTimer--;
            if (this.comboTimer <= 0) {
                this.resetCombo();
            }
        }

        // Update time slow timer
        if (this.timeSlowTimer > 0) {
            this.timeSlowTimer--;
            if (this.timeSlowTimer <= 0) {
                this.enemyShotSlowMultiplier = 1.0; // Reset to normal
            }
        }

        // Update screen shake
        if (this.screenShake > 0) {
            this.screenShake *= this.shakeDecay;
            if (this.screenShake < 0.1) this.screenShake = 0;
        }

        // Check collisions
        this.checkCollisions();
    }

    updateBackground() {
        // Update stars
        this.stars.forEach(star => {
            star.y += star.speed;
            if (star.y > this.canvas.height) {
                star.y = 0;
                star.x = random(0, this.canvas.width);
            }
            // Twinkle effect
            star.twinklePhase += star.twinkleSpeed;
        });

        // Update planets (very slow movement)
        this.planets.forEach(planet => {
            planet.y += planet.speed;
            if (planet.y > this.canvas.height + planet.size) {
                planet.y = -planet.size;
                planet.x = random(0, this.canvas.width);
            }
        });
    }

    draw() {
        // Apply screen shake
        let shakeX = 0;
        let shakeY = 0;
        if (this.screenShake > 0) {
            shakeX = (Math.random() - 0.5) * this.screenShake;
            shakeY = (Math.random() - 0.5) * this.screenShake;
        }

        this.ctx.save();
        this.ctx.translate(shakeX, shakeY);

        // Clear canvas
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw background
        this.drawBackground();

        // Draw game objects (back to front)
        this.powerUps.forEach(p => p.draw(this.ctx));
        this.enemyProjectiles.forEach(p => p.draw(this.ctx));
        this.projectiles.forEach(p => p.draw(this.ctx));
        this.enemies.forEach(e => e.draw(this.ctx));
        if (this.boss) {
            this.boss.draw(this.ctx);
        }
        if (this.player) {
            this.player.draw(this.ctx);
        }
        this.particleSystem.draw(this.ctx);

        this.ctx.restore();
    }

    drawBackground() {
        // Draw deep space (black)
        this.ctx.fillStyle = '#000000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw planets (behind stars)
        this.planets.forEach(planet => {
            this.ctx.save();

            // Planet glow
            const gradient = this.ctx.createRadialGradient(
                planet.x, planet.y, planet.size * 0.3,
                planet.x, planet.y, planet.size
            );
            gradient.addColorStop(0, planet.color);
            gradient.addColorStop(0.7, planet.color);
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

            this.ctx.shadowBlur = 30;
            this.ctx.shadowColor = planet.glowColor;
            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(planet.x, planet.y, planet.size, 0, Math.PI * 2);
            this.ctx.fill();

            this.ctx.restore();
        });

        // Draw stars
        this.stars.forEach(star => {
            const twinkle = 0.5 + Math.sin(star.twinklePhase) * 0.5;
            const alpha = star.brightness * twinkle;

            this.ctx.save();
            this.ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            this.ctx.shadowBlur = star.size * 2;
            this.ctx.shadowColor = '#ffffff';
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
    }

    spawnEnemy() {
        const padding = 50;
        const x = random(padding, this.canvas.width - padding - 60);

        // Determine enemy type based on wave
        let type = 1;
        if (this.wave >= 5) {
            // Mix all types
            const rand = Math.random();
            if (rand < 0.5) type = 1;
            else if (rand < 0.85) type = 2;
            else type = 3;
        } else if (this.wave >= 3) {
            // Mix type 1 and 2
            type = Math.random() < 0.7 ? 1 : 2;
        }

        const enemy = new Enemy(x, -70, this.imageLoader, type);
        this.enemies.push(enemy);
        this.enemiesSpawned++;
    }

    nextWave() {
        // Calculate wave bonus
        const waveBonus = 1000 + (this.wave - 1) * 500;
        this.score += waveBonus;

        // Show wave complete notification
        this.showingWaveComplete = true;
        this.waveCompleteTimer = 0;
        this.waveCompleteEl.classList.remove('hidden');
        document.getElementById('wave-bonus').textContent = `+${waveBonus} BONUS`;

        // Play sound
        this.audioManager.playSound('waveComplete');

        // Increase difficulty
        this.wave++;
        this.enemiesPerWave += 3; // Increased from 2 - MORE ENEMIES PER WAVE!
        this.enemiesSpawned = 0;
        this.enemiesDefeated = 0;
        this.spawnDelay = Math.max(20, this.spawnDelay - 2); // Faster spawning progression

        // Check if next wave is boss wave (every 3 waves - faster action!)
        if (this.wave % 3 === 0) {
            this.isBossWave = true;
            this.bossWarning = true;
            this.bossWarningTimer = 0;
            this.bossWarningEl.classList.remove('hidden');
        } else {
            this.isBossWave = false;
        }

        this.updateHUD();
    }

    bossDefeated() {
        // Large bonus
        const bossBonus = 5000 + (this.wave - 3) * 2000;
        this.score += bossBonus;

        // Show completion notification
        this.showingWaveComplete = true;
        this.waveCompleteTimer = 0;
        this.waveCompleteEl.classList.remove('hidden');
        document.getElementById('wave-bonus').textContent = `BOSS DEFEATED! +${bossBonus}`;

        // Play sound
        this.audioManager.playSound('waveComplete');

        // Next wave
        this.wave++;
        this.enemiesPerWave += 3; // Increased from 2
        this.enemiesSpawned = 0;
        this.enemiesDefeated = 0;
        this.isBossWave = false;
        this.boss = null;

        this.updateHUD();
    }

    spawnBoss() {
        // Create boss first to get its width
        this.boss = new Boss(0, -150, this.imageLoader, this.wave);
        // Center it based on actual boss width
        this.boss.x = this.canvas.width / 2 - this.boss.width / 2;
        this.boss.centerX = this.boss.x;
    }

    spawnBossMinion() {
        // Spawn minions near boss
        const padding = 50;
        const side = Math.random() < 0.5 ? -1 : 1;
        const x = this.boss.getCenterX() + side * random(60, 120);
        const clampedX = clamp(x, padding, this.canvas.width - padding - 60);

        const enemy = new Enemy(clampedX, this.boss.y, this.imageLoader, 1);
        this.enemies.push(enemy);
    }

    testSpawnBoss() {
        // Test button to spawn boss immediately (B key)
        // Clear all enemies and spawn boss
        this.enemies = [];
        this.enemyProjectiles = [];
        this.isBossWave = true;
        this.bossWarning = true;
        this.bossWarningTimer = 0;
        this.bossWarningEl.classList.remove('hidden');

        // Show "BOSS TEST" message
        console.log('🎭 BOSS TEST MODE - Wave', this.wave);
    }

    createPlayerProjectiles() {
        if (!this.weaponManager || !this.player) return;

        const speedMultiplier = this.player.getShotSpeedMultiplier();
        const projectiles = this.weaponManager.createProjectiles(
            this.player.getCenterX() - 6,
            this.player.y,
            speedMultiplier
        );

        this.projectiles.push(...projectiles);
    }

    createEnemyProjectile(enemy) {
        const baseSpeed = 4.5; // Reduced by 10% from 5
        const speed = baseSpeed * this.enemyShotSlowMultiplier;
        const projectile = new Projectile(
            enemy.getCenterX() - 6,
            enemy.y + enemy.height,
            speed,
            this.imageLoader,
            false,
            'bolt'
        );
        this.enemyProjectiles.push(projectile);
    }

    createBossProjectile(boss) {
        // Boss shoots 3 bolts in spread pattern
        const centerX = boss.getCenterX();
        const y = boss.y + boss.height;
        const baseSpeed = 4.37; // Reduced by 27% total from original 6 (6 * 0.9 * 0.9 * 0.9)
        const speed = baseSpeed * this.enemyShotSlowMultiplier;

        for (let i = -1; i <= 1; i++) {
            const projectile = new Projectile(
                centerX - 8 + i * 30,
                y,
                speed,
                this.imageLoader,
                false,
                'bossbolt',
                i * 0.2 // Slight angle
            );
            this.enemyProjectiles.push(projectile);
        }
    }

    spawnPowerUp(x, y) {
        // Random power-up type
        const types = Object.values(PowerUpType);
        const type = types[randomInt(0, types.length)];

        const powerUp = new PowerUp(x, y, type, this.imageLoader);
        this.powerUps.push(powerUp);
    }

    collectPowerUp(powerUp) {
        this.audioManager.playSound('powerup');
        this.score += 50;

        switch(powerUp.type) {
            case PowerUpType.SPREAD_SHOT:
                this.weaponManager.setWeapon(WeaponType.SPREAD);
                break;
            case PowerUpType.PULSE_LASER:
                this.weaponManager.setWeapon(WeaponType.PULSE);
                break;
            case PowerUpType.CHARGED_SHOT:
                this.weaponManager.setWeapon(WeaponType.CHARGED);
                break;
            case PowerUpType.SHIELD:
                this.player.activateShield();
                break;
            case PowerUpType.HEALTH:
                this.player.heal();
                break;
            case PowerUpType.HEALTH_MAX:
                this.player.increaseMaxHealth();
                break;
            case PowerUpType.SHOT_SPEED:
                this.player.activateShotSpeedBoost();
                break;
            case PowerUpType.TIME_SLOW:
                this.activateTimeSlow();
                break;
        }

        this.updateHUD();
    }

    activateTimeSlow() {
        this.enemyShotSlowMultiplier = 0.9; // 10% slower
        this.timeSlowTimer = this.timeSlowDuration;
    }

    increaseCombo() {
        this.combo++;
        this.comboTimer = this.comboTimeout;

        if (this.combo > this.maxCombo) {
            this.maxCombo = this.combo;
        }

        this.updateHUD();
    }

    resetCombo() {
        this.combo = 1;
        this.comboTimer = 0;
        this.updateHUD();
    }

    getComboMultiplier() {
        if (this.combo >= 5) return 3;
        if (this.combo >= 3) return 2;
        if (this.combo >= 2) return 1.5;
        return 1;
    }

    checkCollisions() {
        if (!this.player) return;

        const playerBounds = this.player.getBounds();

        // Player projectiles vs enemies
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            const projectile = this.projectiles[i];
            const pBounds = projectile.getBounds();

            for (let j = this.enemies.length - 1; j >= 0; j--) {
                const enemy = this.enemies[j];
                const eBounds = enemy.getBounds();

                if (checkCollision(pBounds, eBounds)) {
                    this.projectiles.splice(i, 1);

                    const damage = projectile.getDamage();

                    if (enemy.takeDamage(damage)) {
                        this.enemies.splice(j, 1);

                        // Calculate score with combo multiplier
                        const basePoints = enemy.points;
                        const points = Math.floor(basePoints * this.getComboMultiplier());
                        this.score += points;

                        this.enemiesDefeated++;
                        this.increaseCombo();

                        // Spawn power-up chance
                        if (enemy.shouldDropPowerUp()) {
                            this.spawnPowerUp(enemy.getCenterX(), enemy.getCenterY());
                        }

                        this.updateHUD();

                        // Create explosion
                        this.audioManager.playSound('explosion');
                        this.particleSystem.createEnemyExplosion(
                            enemy.getCenterX(),
                            enemy.getCenterY()
                        );
                    } else {
                        // Hit but not destroyed
                        this.audioManager.playSound('hit');
                        this.particleSystem.createSmallExplosion(
                            enemy.getCenterX(),
                            enemy.getCenterY()
                        );
                    }
                    break;
                }
            }
        }

        // Enemy projectiles vs player
        for (let i = this.enemyProjectiles.length - 1; i >= 0; i--) {
            const projectile = this.enemyProjectiles[i];
            const pBounds = projectile.getBounds();

            if (checkCollision(pBounds, playerBounds)) {
                this.enemyProjectiles.splice(i, 1);

                if (this.player.takeDamage()) {
                    this.audioManager.playSound('hit');
                    this.updateHUD();
                    this.screenShake = 15;
                    this.resetCombo();
                    this.particleSystem.createSmallExplosion(
                        this.player.getCenterX(),
                        this.player.getCenterY()
                    );
                }
            }
        }

        // Enemies vs player (collision)
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const enemy = this.enemies[i];
            const eBounds = enemy.getBounds();

            if (checkCollision(eBounds, playerBounds)) {
                this.enemies.splice(i, 1);
                this.enemiesDefeated++;

                if (this.player.takeDamage()) {
                    this.audioManager.playSound('hit');
                    this.updateHUD();
                    this.screenShake = 20;
                    this.resetCombo();

                    // Large explosion
                    this.particleSystem.createExplosion(
                        this.player.getCenterX(),
                        this.player.getCenterY(),
                        35,
                        ['#ff0000', '#ff6600', '#ffff00', '#00ff00']
                    );
                }

                // Enemy explosion too
                this.audioManager.playSound('explosion');
                this.particleSystem.createEnemyExplosion(
                    enemy.getCenterX(),
                    enemy.getCenterY()
                );
            }
        }

        // Power-ups vs player
        for (let i = this.powerUps.length - 1; i >= 0; i--) {
            const powerUp = this.powerUps[i];
            const pBounds = powerUp.getBounds();

            if (checkCollision(pBounds, playerBounds)) {
                this.powerUps.splice(i, 1);
                this.collectPowerUp(powerUp);

                // Create collection effect
                this.particleSystem.createExplosion(
                    powerUp.x + powerUp.width / 2,
                    powerUp.y + powerUp.height / 2,
                    15,
                    [powerUp.color, '#ffffff']
                );
            }
        }

        // Boss collisions
        if (this.boss && this.boss.isActive()) {
            const bossBounds = this.boss.getBounds();

            // Player projectiles vs boss
            for (let i = this.projectiles.length - 1; i >= 0; i--) {
                const projectile = this.projectiles[i];
                const pBounds = projectile.getBounds();

                if (checkCollision(pBounds, bossBounds)) {
                    this.projectiles.splice(i, 1);

                    const damage = projectile.getDamage();
                    const result = this.boss.takeDamage(damage);

                    if (result === 'destroyed') {
                        // Boss defeated
                        this.audioManager.playSound('explosion');
                        this.particleSystem.createExplosion(
                            this.boss.getCenterX(),
                            this.boss.getCenterY(),
                            60,
                            ['#ff0000', '#ff6600', '#ffff00', '#ffffff']
                        );

                        // Spawn power-ups
                        for (let j = 0; j < 3; j++) {
                            const offsetX = random(-40, 40);
                            const offsetY = random(-40, 40);
                            this.spawnPowerUp(
                                this.boss.getCenterX() + offsetX,
                                this.boss.getCenterY() + offsetY
                            );
                        }
                    } else if (result === 'phase_change') {
                        // Phase transition
                        this.audioManager.playSound('hit');
                        this.particleSystem.createExplosion(
                            this.boss.getCenterX(),
                            this.boss.getCenterY(),
                            40,
                            ['#ffff00', '#ff9900']
                        );
                        this.screenShake = 15;
                    } else if (result === 'shield_broken') {
                        // Shield destroyed
                        this.audioManager.playSound('explosion');
                        this.particleSystem.createExplosion(
                            this.boss.getCenterX(),
                            this.boss.getCenterY(),
                            30,
                            ['#00ffff', '#00aaff', '#ffffff']
                        );
                        this.screenShake = 10;
                    } else if (result === 'shield_hit') {
                        // Hit shield
                        this.audioManager.playSound('hit');
                        this.particleSystem.createSmallExplosion(
                            this.boss.getCenterX(),
                            this.boss.getCenterY(),
                            10,
                            ['#00ffff', '#00aaff']
                        );
                    } else {
                        // Regular hit
                        this.audioManager.playSound('hit');
                        this.particleSystem.createSmallExplosion(
                            this.boss.getCenterX(),
                            this.boss.getCenterY()
                        );
                    }

                    this.score += 10; // Points per hit
                    this.updateHUD();
                }
            }

            // Boss vs player (collision)
            if (checkCollision(bossBounds, playerBounds)) {
                if (this.player.takeDamage()) {
                    this.audioManager.playSound('hit');
                    this.updateHUD();
                    this.screenShake = 25;
                    this.resetCombo();

                    this.particleSystem.createExplosion(
                        this.player.getCenterX(),
                        this.player.getCenterY(),
                        35,
                        ['#ff0000', '#ff6600', '#ffff00', '#00ff00']
                    );
                }
            }

            // Boss ray attack vs player
            if (this.boss.isFiringRay) {
                const raySegments = this.boss.getRayBounds();
                if (raySegments) {
                    for (const segment of raySegments) {
                        if (checkCollision(segment, playerBounds)) {
                            // Ray hit - continuous damage
                            if (this.player.takeDamage()) {
                                this.audioManager.playSound('hit');
                                this.updateHUD();
                                this.screenShake = 20;
                                this.resetCombo();

                                this.particleSystem.createSmallExplosion(
                                    this.player.getCenterX(),
                                    this.player.getCenterY()
                                );
                            }
                            break; // Only damage once per frame
                        }
                    }
                }
            }
        }
    }

    updateHUD() {
        document.getElementById('score').textContent = `SCORE: ${this.score}`;
        document.getElementById('wave').textContent = `WAVE: ${this.wave}`;
        document.getElementById('lives').textContent = `LIVES: ${this.player ? this.player.lives : 0}`;

        // Update health bar with hearts
        const health = this.player ? this.player.health : 0;
        const maxHealth = this.player ? this.player.maxHealth : 5;
        const hearts = '❤'.repeat(health);
        const emptyHearts = '♡'.repeat(Math.max(0, maxHealth - health));
        document.getElementById('health').textContent = `HP: ${hearts}${emptyHearts}`;

        // Update combo
        const comboEl = document.getElementById('combo');
        if (this.combo > 1) {
            comboEl.textContent = `COMBO: x${this.combo}`;
            comboEl.classList.remove('hidden');
        } else {
            comboEl.classList.add('hidden');
        }

        // Update weapon info
        const weaponEl = document.getElementById('weapon-info');
        if (this.weaponManager && this.weaponManager.hasSpecialWeapon()) {
            const weaponName = this.weaponManager.getCurrentWeapon().toUpperCase();
            const timeLeft = this.weaponManager.getTimeRemaining();
            weaponEl.textContent = `${weaponName}: ${timeLeft}s`;
            weaponEl.classList.remove('hidden');
        } else {
            weaponEl.classList.add('hidden');
        }
    }

    gameOver() {
        this.gameState = 'gameover';
        this.hud.classList.add('hidden');
        this.gameOverScreen.classList.remove('hidden');

        document.getElementById('final-score').textContent = `SCORE: ${this.score}`;
        document.getElementById('final-wave').textContent = `REACHED WAVE: ${this.wave}`;
        document.getElementById('max-combo').textContent = `MAX COMBO: x${this.maxCombo}`;

        // Check for high score
        const rank = this.storageManager.saveHighScore(this.score, this.wave, this.maxCombo);
        const highScoreEl = document.getElementById('high-score-rank');
        if (rank > 0) {
            highScoreEl.textContent = `NEW HIGH SCORE! Rank #${rank}`;
            highScoreEl.classList.remove('hidden');
        } else {
            highScoreEl.classList.add('hidden');
        }

        // Player death explosion
        if (this.player) {
            this.audioManager.playSound('explosion');
            this.particleSystem.createPlayerExplosion(
                this.player.getCenterX(),
                this.player.getCenterY()
            );
        }
    }
}

// Start the game when page loads
window.addEventListener('load', () => {
    new Game();
});
