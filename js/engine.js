// --- GAME ENGINE & LEARNING ALGORITHMS ---

const GameEngine = {
    // Constants
    MAX_HEARTS: 5,
    XP_PER_LEVEL: 1000,
    XP_CORRECT: 50,
    XP_BONUS_STREAK: 10,

    // --- SM-2 SPACED REPETITION ALGORITHM ---
    // quality: 0-5 (0=Blackout, 3=Pass, 5=Perfect)
    calculateNextReview: (prevInterval, prevEase, quality) => {
        let interval, ease;

        if (quality < 3) {
            interval = 1; // Reset to 1 day if failed
            ease = prevEase; // Ease doesn't change on fail in some variants, or could drop
        } else {
            if (prevInterval === 0) interval = 1;
            else if (prevInterval === 1) interval = 6;
            else interval = Math.round(prevInterval * prevEase);

            ease = prevEase + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
        }

        if (ease < 1.3) ease = 1.3; // Floor for ease

        const nextDate = Date.now() + (interval * 24 * 60 * 60 * 1000);
        return { interval, ease, nextDate };
    },

    // --- PLAYER STATE MANAGEMENT ---
    initProfile: () => {
        return {
            xp: 0,
            level: 1,
            hearts: 5,
            lastLogin: new Date().toDateString(),
            streakDays: 0,
            gems: 0,
            lastHeartRegen: Date.now()
        };
    },

    checkStreak: (profile) => {
        const today = new Date().toDateString();
        if (profile.lastLogin !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);

            if (profile.lastLogin === yesterday.toDateString()) {
                profile.streakDays++;
            } else {
                profile.streakDays = 1; // Reset or Start new
            }
            profile.lastLogin = today;
            return true; // Streak updated
        }
        return false;
    },

    addXP: (profile, amount) => {
        profile.xp += amount;
        // Simple Level Formula: Level = Floor(XP / 1000) + 1
        const calculatedLevel = Math.floor(profile.xp / GameEngine.XP_PER_LEVEL) + 1;
        if (calculatedLevel > profile.level) {
            profile.level = calculatedLevel;
            return true; // Leveled Up!
        }
        return false;
    },

    loseHeart: (profile) => {
        if (profile.hearts > 0) {
            profile.hearts--;
            return true; // Heart lost
        }
        return false; // Game Over state
    },

    regenHearts: (profile) => {
        const now = Date.now();
        const lastRegen = profile.lastHeartRegen || now;
        const hoursPassed = (now - lastRegen) / (1000 * 60 * 60);
        const heartsToRegen = Math.floor(hoursPassed / 4); // 1 heart per 4 hours

        if (heartsToRegen > 0 && profile.hearts < GameEngine.MAX_HEARTS) {
            profile.hearts = Math.min(profile.hearts + heartsToRegen, GameEngine.MAX_HEARTS);
            profile.lastHeartRegen = now;
            return heartsToRegen;
        }
        if (heartsToRegen > 0) {
            profile.lastHeartRegen = now;
        }
        return 0;
    }
};

window.GameEngine = GameEngine;
