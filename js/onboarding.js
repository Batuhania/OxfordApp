// --- ONBOARDING SYSTEM ---

const Onboarding = {
    isFirstTime: () => {
        return !localStorage.getItem('oxfordOnboardingComplete');
    },

    markComplete: () => {
        localStorage.setItem('oxfordOnboardingComplete', '1');
    },

    setDailyGoal: (minutes) => {
        localStorage.setItem('oxfordDailyGoal', minutes);
        userProfile.dailyGoal = minutes;
        saveProfile();
    },

    getDailyGoal: () => {
        return parseInt(localStorage.getItem('oxfordDailyGoal')) || 10;
    },

    show: () => {
        document.getElementById('onboardingOverlay').style.display = 'flex';
        document.getElementById('onboardingOverlay').classList.add('open');
    },

    hide: () => {
        document.getElementById('onboardingOverlay').classList.remove('open');
        setTimeout(() => {
            document.getElementById('onboardingOverlay').style.display = 'none';
        }, 300);
    },

    nextStep: (currentStep) => {
        document.querySelectorAll('.onboarding-step').forEach(s => s.classList.remove('active'));
        document.getElementById(`onboardingStep${currentStep + 1}`).classList.add('active');
    },

    complete: (selectedGoal) => {
        Onboarding.setDailyGoal(selectedGoal);
        Onboarding.markComplete();
        Onboarding.hide();

        // Welcome Toast
        setTimeout(() => {
            showToast(`🎉 Hoş geldin! Günlük hedefin: ${selectedGoal} dakika`);
            fireConfetti();
        }, 500);
    }
};

window.Onboarding = Onboarding;
