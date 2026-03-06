// --- USER STATE MANAGEMENT ---
const User = {
    get isPro() {
        return localStorage.getItem('oxfordProUser') === 'true';
    },
    set isPro(val) {
        localStorage.setItem('oxfordProUser', val ? 'true' : 'false');
    },

    // Profile data
    get profile() {
        return JSON.parse(localStorage.getItem('oxfordUserProfile')) || {
            name: 'Öğrenci',
            avatar: '👤',
            dailyGoal: 10,
            streakDays: 0,
            xp: 0,
            level: 1,
            hearts: 5
        };
    },

    // Check if onboarding completed
    get hasCompletedOnboarding() {
        return localStorage.getItem('oxfordOnboardingDone') === 'true';
    },

    // Upgrade to Pro
    upgrade() {
        this.isPro = true;
        showToast('🎉 Pro\'ya yükseltildiniz!');
        location.reload();
    }
};

window.User = User;
