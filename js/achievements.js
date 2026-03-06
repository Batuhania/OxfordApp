// --- ACHIEVEMENT SYSTEM ---

const Achievements = {
    list: [
        { id: 'first_word', name: 'İlk Adım', desc: '1 kelime öğren', icon: '👶', condition: (stats) => stats.greenCount >= 1 },
        { id: 'green_10', name: 'Yeşil Başlangıç', desc: '10 yeşil kelime', icon: '🌱', condition: (stats) => stats.greenCount >= 10 },
        { id: 'green_50', name: 'Yeşil Ordu', desc: '50 yeşil kelime', icon: '💚', condition: (stats) => stats.greenCount >= 50 },
        { id: 'green_100', name: 'Yeşil Usta', desc: '100 yeşil kelime', icon: '🌳', condition: (stats) => stats.greenCount >= 100 },
        { id: 'streak_3', name: 'Üç Gün Seri', desc: '3 gün üst üste', icon: '🔥', condition: (stats) => stats.streakDays >= 3 },
        { id: 'streak_7', name: 'Haftalık Seri', desc: '7 gün üst üste', icon: '🔥🔥', condition: (stats) => stats.streakDays >= 7 },
        { id: 'streak_30', name: 'Aylık Seri', desc: '30 gün üst üste', icon: '🏆', condition: (stats) => stats.streakDays >= 30 },
        { id: 'level_5', name: 'Çırak', desc: 'Seviye 5', icon: '⭐', condition: (stats) => stats.level >= 5 },
        { id: 'level_10', name: 'Usta', desc: 'Seviye 10', icon: '🌟', condition: (stats) => stats.level >= 10 },
        { id: 'xp_1000', name: 'XP Avcısı', desc: '1000 XP topla', icon: '✨', condition: (stats) => stats.xp >= 1000 }
    ],

    getUnlocked: () => {
        return JSON.parse(localStorage.getItem('oxfordAchievements')) || [];
    },

    saveUnlocked: (list) => {
        localStorage.setItem('oxfordAchievements', JSON.stringify(list));
    },

    getStats: () => {
        let greenCount = 0;
        Object.values(userData).forEach(u => { if (u.s === 2) greenCount++; });

        return {
            greenCount: greenCount,
            streakDays: userProfile?.streakDays || 0,
            level: userProfile?.level || 1,
            xp: userProfile?.xp || 0
        };
    },

    check: () => {
        const stats = Achievements.getStats();
        const unlocked = Achievements.getUnlocked();
        let newUnlocks = [];

        Achievements.list.forEach(ach => {
            if (!unlocked.includes(ach.id) && ach.condition(stats)) {
                unlocked.push(ach.id);
                newUnlocks.push(ach);
            }
        });

        if (newUnlocks.length > 0) {
            Achievements.saveUnlocked(unlocked);
            newUnlocks.forEach(ach => {
                showToast(`🏆 Başarım: ${ach.icon} ${ach.name}`);
            });
            if (newUnlocks.length > 0) fireConfetti();
        }

        return newUnlocks;
    },

    showModal: () => {
        const unlocked = Achievements.getUnlocked();
        const container = document.getElementById('achievementList');
        container.innerHTML = '';

        Achievements.list.forEach(ach => {
            const isUnlocked = unlocked.includes(ach.id);
            const div = document.createElement('div');
            div.className = `achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`;
            div.innerHTML = `
                <div class="ach-icon">${isUnlocked ? ach.icon : '🔒'}</div>
                <div class="ach-info">
                    <div class="ach-name">${ach.name}</div>
                    <div class="ach-desc">${ach.desc}</div>
                </div>
            `;
            container.appendChild(div);
        });

        document.getElementById('achievementOverlay').classList.add('open');
    },

    closeModal: () => {
        document.getElementById('achievementOverlay').classList.remove('open');
    }
};

window.Achievements = Achievements;
