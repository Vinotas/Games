// Local storage manager for high scores (Milestone 3)

class StorageManager {
    constructor() {
        this.storageKey = 'retro_space_shooter_highscores';
        this.maxScores = 10;
    }

    getHighScores() {
        try {
            const data = localStorage.getItem(this.storageKey);
            if (data) {
                return JSON.parse(data);
            }
        } catch (e) {
            console.error('Error loading high scores:', e);
        }
        return [];
    }

    saveHighScore(score, wave, combo) {
        try {
            const scores = this.getHighScores();
            const newScore = {
                score: score,
                wave: wave,
                combo: combo,
                date: new Date().toISOString()
            };

            scores.push(newScore);
            scores.sort((a, b) => b.score - a.score);
            scores.splice(this.maxScores); // Keep only top 10

            localStorage.setItem(this.storageKey, JSON.stringify(scores));

            // Return rank (1-10, or 0 if not in top 10)
            const rank = scores.findIndex(s => s === newScore);
            return rank >= 0 ? rank + 1 : 0;
        } catch (e) {
            console.error('Error saving high score:', e);
            return 0;
        }
    }

    isHighScore(score) {
        const scores = this.getHighScores();
        if (scores.length < this.maxScores) return true;
        return score > scores[scores.length - 1].score;
    }

    clearHighScores() {
        try {
            localStorage.removeItem(this.storageKey);
            return true;
        } catch (e) {
            console.error('Error clearing high scores:', e);
            return false;
        }
    }
}
