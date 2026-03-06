// --- DATA & STATE MANAGEMENT ---
let userData = JSON.parse(localStorage.getItem('oxfordV7Data')) || {};
// Use User.profile to ensure it's never null (handles defaults)
let userProfile = User.profile;
let rawData = [];
let activeFilterCefr = 'ALL';
let activeFilterColor = 'ALL';
let activePack = 'all'; // New global state
let displayedLimit = 50;
let currentFilteredList = [];
const cefrDesc = { "A1": "Günlük Temel", "A2": "Günlük İletişim", "B1": "Okul & İş", "B2": "Akıcı İletişim", "C1": "Akademik & Profesyonel", "C2": "Ana Dil Seviyesi" };
// User object is now defined in user.js
let autoAudio = localStorage.getItem("autoAudio") === "1";

async function loadDictionary() {
    try {
        // Cache busting to ensure fresh data
        const response = await fetch(`dictionary.json?v=${Date.now()}`);
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

        const json = await response.json();
        if (!Array.isArray(json) || json.length === 0) throw new Error("Dictionary data is empty or invalid");

        rawData = json;
        localStorage.setItem('oxfordMasterDict', JSON.stringify(rawData));

        // Init Profile if new
        if (!userProfile) {
            userProfile = GameEngine.initProfile();
            saveProfile();
        }

        // Check Streak
        if (GameEngine.checkStreak(userProfile)) {
            showToast(`🔥 Günlük Seri: ${userProfile.streakDays} Gün!`);
            // Reset hearts on new day
            userProfile.hearts = GameEngine.MAX_HEARTS;
            saveProfile();
        }

        // Regenerate hearts based on time
        const regenCount = GameEngine.regenHearts(userProfile);
        if (regenCount > 0) {
            showToast(`💚 +${regenCount} can yenilendi!`);
            saveProfile();
        }

        // Migration: Check if userData items need SRS fields
        let migrationCount = 0;
        Object.keys(userData).forEach(key => {
            const u = userData[key];
            if (u.nextReview === undefined) {
                // Migrate old Red/Green to SRS
                // Green (2) -> Next review in 3 days, Ease 2.5
                // Yellow (1) -> Next review tomorrow, Ease 2.0
                // Red (0) -> Next review today, Ease 1.5
                const now = Date.now();
                if (u.s === 2) { u.interval = 3; u.ease = 2.5; u.nextReview = now + (3 * 86400000); }
                else if (u.s === 1) { u.interval = 1; u.ease = 2.0; u.nextReview = now + (1 * 86400000); }
                else { u.interval = 0; u.ease = 1.3; u.nextReview = now; }
                migrationCount++;
            }
        });
        if (migrationCount > 0) {
            console.log(`Migrated ${migrationCount} words to SRS.`);
            localStorage.setItem('oxfordV7Data', JSON.stringify(userData));
        }

        updateUIHeader(); // Update Hearts/XP
        return true; // Success
    } catch (error) {
        console.error(error);
        const cached = localStorage.getItem('oxfordMasterDict');
        if (cached) {
            rawData = JSON.parse(cached);
            return true; // Success from cache
        } else {
            const msg = `Veri Yüklenemedi: ${error.message}`;
            document.getElementById('loadingScreen').innerHTML = `<div style="color:var(--c-c1); text-align:center; padding:20px;"><h3>${msg}</h3><br><button class="btn btn-primary" onclick="location.reload()">Tekrar Dene</button></div>`;
            return false; // Fatal error
        }
    }
}

function saveProfile() {
    localStorage.setItem('oxfordUserProfile', JSON.stringify(userProfile));
    updateUIHeader();
    if (typeof Achievements !== 'undefined') Achievements.check();
}

function updateUIHeader() {
    // We will need to update HTML to show these
    const xpEl = document.getElementById('xpDisplay');
    const heartEl = document.getElementById('heartDisplay');
    const levelEl = document.getElementById('levelDisplay');

    if (xpEl) xpEl.innerText = `${userProfile.xp} XP`;
    if (heartEl) heartEl.innerText = `${userProfile.hearts}`;
    if (levelEl) levelEl.innerText = `LVL ${userProfile.level}`;
}

function updateLevelCounts() {
    const counts = { "A1": 0, "A2": 0, "B1": 0, "B2": 0, "C1": 0, "C2": 0 };
    rawData.forEach(item => { if (counts[item.c] !== undefined) counts[item.c]++; });
    if (document.getElementById('cnt-A1')) document.getElementById('cnt-A1').innerText = `(${counts.A1})`;
    if (document.getElementById('cnt-A2')) document.getElementById('cnt-A2').innerText = `(${counts.A2})`;
    if (document.getElementById('cnt-B1')) document.getElementById('cnt-B1').innerText = `(${counts.B1})`;
    if (document.getElementById('cnt-B2')) document.getElementById('cnt-B2').innerText = `(${counts.B2})`;
    const cTotal = (counts.C1 || 0) + (counts.C2 || 0);
    if (document.getElementById('cnt-C1')) document.getElementById('cnt-C1').innerText = `(${cTotal})`;
}

function updateStats() {
    if (rawData.length === 0) return;
    let c = { 0: 0, 1: 0, 2: 0 };
    rawData.forEach(item => { const s = (userData[item.id] && userData[item.id].s) || 0; c[s]++; });
    document.getElementById('c-red').innerText = c[0]; document.getElementById('c-yellow').innerText = c[1]; document.getElementById('c-green').innerText = c[2];
    const total = rawData.length;
    document.getElementById('prog-green').style.width = (c[2] / total * 100) + "%";
    document.getElementById('prog-yellow').style.width = (c[1] / total * 100) + "%";
    document.getElementById('prog-red').style.width = (c[0] / total * 100) + "%";
}

function setFilter(c, el) {
    if (activeFilterCefr === c) activeFilterCefr = 'ALL';
    else activeFilterCefr = c;
    updateChips(el.parentElement, activeFilterCefr, 'cefr');
    displayedLimit = 50; render();
}

function setColorFilter(c, el) {
    if (activeFilterColor === c) activeFilterColor = 'ALL';
    else activeFilterColor = c;
    updateChips(el.parentElement, activeFilterColor, 'color');
    displayedLimit = 50; render();
}

function setPack(id, el) {
    const pack = Packs.find(p => p.id === id);

    activePack = id;
    // Update chip UI manually since it's a new group
    Array.from(el.parentElement.children).forEach(ch => ch.classList.remove('active'));
    el.classList.add('active');

    displayedLimit = 50; render();
    showToast(`📦 Paket: ${pack.name}`);
}

function updateChips(parent, activeValue, groupName) {
    Array.from(parent.children).forEach(ch => {
        if (groupName === 'cefr') {
            if (ch.dataset.level === activeValue) ch.classList.add('active');
            else ch.classList.remove('active');
        } else {
            ch.classList.remove('active');
        }
    });

    if (groupName === 'color') {
        // Use data-val attribute for robust matching
        Array.from(parent.children).forEach(ch => {
            // Loose equality for '0' == 0
            if (ch.dataset.val == activeValue) ch.classList.add('active');
            else ch.classList.remove('active');
        });
    }
}

function render() {
    const grid = document.getElementById('grid');
    const txt = document.getElementById('searchInput').value.toLowerCase();
    const loadBtn = document.getElementById('loadMoreContainer');

    currentFilteredList = rawData.filter(item => {
        const u = userData[item.id] || { s: 0 };

        // Pack Filter
        if (activePack !== 'all') {
            const pack = Packs.find(p => p.id === activePack);
            if (pack && pack.filter && !pack.filter(item)) return false;
        }

        if (txt && !item.w.toLowerCase().includes(txt)) return false;

        if (activeFilterCefr !== 'ALL') {
            if (activeFilterCefr === 'C1') { if (item.c !== 'C1' && item.c !== 'C2') return false; }
            else { if (item.c !== activeFilterCefr) return false; }
        }
        if (activeFilterColor !== 'ALL' && u.s !== activeFilterColor) return false;
        return true;
    });

    grid.innerHTML = '';
    if (currentFilteredList.length === 0) {
        let msg = "Bu filtrede kelime yok.";
        if (activeFilterColor === 0) msg = "Harika! Hiç Kırmızı kelime kalmadı.";
        else if (activeFilterColor === 2) msg = "Henüz Yeşil kelime yok.";
        grid.innerHTML = `<div class="empty-state"><div class="empty-icon">🌵</div><h3>${msg}</h3></div>`;
        loadBtn.style.display = 'none';
    } else {
        const toShow = currentFilteredList.slice(0, displayedLimit);
        const frag = document.createDocumentFragment();
        toShow.forEach((item, index) => {
            const u = userData[item.id] || { s: 0 };
            const hasNote = u.n ? 'has-note' : '';
            const level = item.c || '??';
            const badgeClass = item.c ? `cefr-${item.c}` : 'cefr-unknown';

            const div = document.createElement('div');
            div.className = `card st-${u.s} ${hasNote}`;
            div.tabIndex = 0;
            div.setAttribute('role', 'button');
            div.setAttribute('aria-label', `${item.w}, ${level} seviyesi`);
            div.onclick = () => openModal(item.id);

            div.innerHTML = `<div class="has-note-dot"></div><span class="word-txt">${item.w}</span><span class="cefr-badge ${badgeClass}">${level}</span>`;
            frag.appendChild(div);
        });
        grid.appendChild(frag);
        loadBtn.style.display = displayedLimit < currentFilteredList.length ? 'block' : 'none';
    }
}

function loadMore() { displayedLimit += 50; render(); }

// Global access
window.loadDictionary = loadDictionary;
window.render = render;
window.updateLevelCounts = updateLevelCounts;
window.updateStats = updateStats;
window.setFilter = setFilter;
window.setColorFilter = setColorFilter;
