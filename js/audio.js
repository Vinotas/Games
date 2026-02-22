// Audio manager for sound effects and music (Milestone 2)

class AudioManager {
    constructor() {
        this.sounds = {};
        this.music = null;
        this.enabled = true;
        this.volume = 0.5;
        this.musicVolume = 0.3;

        // Create simple sound effects using Web Audio API
        this.audioContext = null;
        this.initAudioContext();
    }

    initAudioContext() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio API not supported');
        }
    }

    // Resume audio context (required after user interaction)
    resume() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }

    // Play a simple synthesized sound effect
    playSound(type) {
        if (!this.enabled || !this.audioContext) return;

        this.resume();

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        switch(type) {
            case 'shoot':
                this.playShootSound(ctx, now);
                break;
            case 'explosion':
                this.playExplosionSound(ctx, now);
                break;
            case 'hit':
                this.playHitSound(ctx, now);
                break;
            case 'powerup':
                this.playPowerUpSound(ctx, now);
                break;
            case 'enemyShoot':
                this.playEnemyShootSound(ctx, now);
                break;
            case 'waveComplete':
                this.playWaveCompleteSound(ctx, now);
                break;
        }
    }

    playShootSound(ctx, now) {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.setValueAtTime(800, now);
        oscillator.frequency.exponentialRampToValueAtTime(200, now + 0.1);

        gainNode.gain.setValueAtTime(this.volume * 0.3, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

        oscillator.start(now);
        oscillator.stop(now + 0.1);
    }

    playExplosionSound(ctx, now) {
        // Layer 1: Deep bass thump
        const bass = ctx.createOscillator();
        const bassGain = ctx.createGain();
        bass.type = 'sine';
        bass.frequency.setValueAtTime(80, now);
        bass.frequency.exponentialRampToValueAtTime(20, now + 0.3);
        bassGain.gain.setValueAtTime(this.volume * 0.8, now);
        bassGain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        bass.connect(bassGain);
        bassGain.connect(ctx.destination);
        bass.start(now);
        bass.stop(now + 0.3);

        // Layer 2: Mid-frequency rumble
        const rumble = ctx.createOscillator();
        const rumbleGain = ctx.createGain();
        rumble.type = 'triangle';
        rumble.frequency.setValueAtTime(200, now);
        rumble.frequency.exponentialRampToValueAtTime(50, now + 0.4);
        rumbleGain.gain.setValueAtTime(this.volume * 0.6, now);
        rumbleGain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        rumble.connect(rumbleGain);
        rumbleGain.connect(ctx.destination);
        rumble.start(now);
        rumble.stop(now + 0.4);

        // Layer 3: High-frequency crackle (white noise)
        const noise = ctx.createBufferSource();
        const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < buffer.length; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.15));
        }
        noise.buffer = buffer;

        const noiseGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(2000, now);
        filter.frequency.exponentialRampToValueAtTime(500, now + 0.3);
        filter.Q.value = 1;

        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(ctx.destination);

        noiseGain.gain.setValueAtTime(this.volume * 0.4, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);

        noise.start(now);
        noise.stop(now + 0.6);
    }

    playHitSound(ctx, now) {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.setValueAtTime(400, now);
        oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.2);

        gainNode.gain.setValueAtTime(this.volume * 0.4, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

        oscillator.start(now);
        oscillator.stop(now + 0.2);
    }

    playPowerUpSound(ctx, now) {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.setValueAtTime(400, now);
        oscillator.frequency.exponentialRampToValueAtTime(1200, now + 0.2);

        gainNode.gain.setValueAtTime(this.volume * 0.3, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

        oscillator.start(now);
        oscillator.stop(now + 0.2);
    }

    playEnemyShootSound(ctx, now) {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.setValueAtTime(600, now);
        oscillator.frequency.exponentialRampToValueAtTime(150, now + 0.15);

        gainNode.gain.setValueAtTime(this.volume * 0.2, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

        oscillator.start(now);
        oscillator.stop(now + 0.15);
    }

    playWaveCompleteSound(ctx, now) {
        // Play ascending notes
        const frequencies = [523, 659, 784, 1047]; // C, E, G, C (one octave up)
        frequencies.forEach((freq, i) => {
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);

            const startTime = now + i * 0.1;
            oscillator.frequency.setValueAtTime(freq, startTime);

            gainNode.gain.setValueAtTime(this.volume * 0.3, startTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3);

            oscillator.start(startTime);
            oscillator.stop(startTime + 0.3);
        });
    }

    setVolume(volume) {
        this.volume = clamp(volume, 0, 1);
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    mute() {
        this.enabled = false;
    }

    unmute() {
        this.enabled = true;
    }
}
