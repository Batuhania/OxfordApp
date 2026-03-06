let currentId = null;
let tempStatus = 0;

async function init() {
    // SECURITY CHECK: PREVENT FILE:// ACCESS
    if (window.location.protocol === 'file:') {
        document.body.innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100vh; background:#0f0f11; color:white; font-family:sans-serif; text-align:center; padding:20px;">
                <h1 style="color:#ef4444; font-size:3rem; margin-bottom:10px;">⚠️ HATA</h1>
                <h2 style="margin-bottom:20px;">Uygulama Yanlış Açıldı</h2>
                <p style="font-size:1.2rem; color:#ccc; max-width:600px; line-height:1.6;">
                    Bu uygulama, güvenlik nedeniyle doğrudan dosyadan (file://) çalıştırılamaz.<br><br>
                    Lütfen terminalde çalıştırdığınız sunucu adresini kullanın:<br>
                    <a href="http://localhost:8080" style="color:#3b82f6; font-size:1.5rem; display:block; margin-top:15px; text-decoration:none;">👉 http://localhost:8080</a>
                </p>
            </div>
        `;
        return;
    }

    document.getElementById('searchInput').addEventListener('input', debounce(() => { displayedLimit = 50; render(); }, 300));
    // Bind global buttons if they aren't onclick in HTML (they are, so this is mostly empty init)
    const success = await loadDictionary();
    if (!success) return; // Stop if data failed to load (Error screen is visible)

    updateLevelCounts();

    if (User.isPro) {
        document.getElementById('adBanner').style.display = 'none';
        const proBtn = document.querySelector('.btn-pro');
        if (proBtn) { proBtn.innerText = "🔥 GRIND"; proBtn.onclick = startGrindMode; }
    } else {
        document.getElementById('adBanner').style.display = 'flex';
    }

    document.getElementById('loadingScreen').style.display = 'none';
    document.getElementById('appContainer').style.display = 'block';
    updateStats();
    render();
    updateAudioBtn();

    // Check for first-time users
    if (Onboarding.isFirstTime()) {
        Onboarding.show();
    }
}

// --- MODAL & QUIZ (STANDARD) ---
function openModal(id) {
    currentId = id; const item = rawData.find(x => x.id === id); const u = userData[id] || { s: 0, n: '' };
    document.getElementById('mWord').innerText = item.w;
    const level = item.c || '??'; const badgeClass = `cefr-${item.c}`;
    document.getElementById('mCefr').innerHTML = `<span class="cefr-badge ${badgeClass}" style="font-size:1rem">${level}</span>`;
    document.getElementById('mDesc').innerText = cefrDesc[level] || "";
    document.getElementById('mNotes').value = u.n || '';

    // Show IPA (phonetic)
    const ipaEl = document.getElementById('mIpa');
    if (ipaEl) { ipaEl.innerText = item.ph || ''; ipaEl.style.display = item.ph ? 'inline' : 'none'; }

    // Show POS (part of speech)
    const posEl = document.getElementById('mPos');
    const posLabels = { n: 'noun', v: 'verb', adj: 'adjective', adv: 'adverb', prep: 'preposition', conj: 'conjunction', art: 'article', pron: 'pronoun', det: 'determiner', excl: 'exclamation' };
    if (posEl) { posEl.innerText = posLabels[item.pos] || item.pos || ''; posEl.style.display = item.pos ? 'inline' : 'none'; }

    // Show example sentence
    const ctxBox = document.getElementById('mContextBox');
    const exEnEl = document.getElementById('mExEn');
    const exTrEl = document.getElementById('mExTr');
    if (ctxBox && item.ex) {
        exEnEl.innerHTML = item.ex.replace(/\*\*(.*?)\*\*/g, '<span class="highlight-word">$1</span>');
        exTrEl.innerHTML = item.tr ? item.tr.replace(/\*\*(.*?)\*\*/g, '<span class="highlight-word">$1</span>') : '';
        ctxBox.style.display = 'block';
    } else if (ctxBox) {
        ctxBox.style.display = 'none';
    }

    document.getElementById('statusArea').style.display = 'none'; document.getElementById('quizArea').style.display = 'block';
    generateQuiz(item); document.getElementById('modalOverlay').classList.add('open'); if (autoAudio) speakModal();
}
function generateQuiz(correctItem) {
    const box = document.getElementById('quizOpts'); box.innerHTML = '';
    let opts = [{ t: Array.isArray(correctItem.m) ? correctItem.m.join(', ') : correctItem.m, isCorrect: true }];

    let pool = rawData.filter(x => x.id !== correctItem.id && x.c === correctItem.c);
    if (pool.length < 2) pool = rawData.filter(x => x.id !== correctItem.id);

    for (let i = 0; i < 2; i++) { if (pool.length > 0) { const r = Math.floor(Math.random() * pool.length); const w = pool[r]; opts.push({ t: Array.isArray(w.m) ? w.m.join(', ') : w.m, isCorrect: false }); pool.splice(r, 1); } }
    opts.sort(() => Math.random() - 0.5);
    opts.forEach(o => { const b = document.createElement('button'); b.className = 'quiz-btn'; b.dataset.isCorrect = o.isCorrect ? 'true' : 'false'; b.innerText = o.t; b.onclick = () => handleAnswer(b, o.isCorrect, correctItem.id); box.appendChild(b); });
}
function handleAnswer(btn, isCorrect, id) {
    document.querySelectorAll('.quiz-btn').forEach(b => { b.disabled = true; if (b === btn && !isCorrect) b.classList.add('wrong'); if (b.dataset.isCorrect === "true") b.classList.add('correct'); });
    if (isCorrect) { AudioController.playTone('success'); document.getElementById('appContainer').classList.add('flash-success'); setTimeout(() => document.getElementById('appContainer').classList.remove('flash-success'), 400); }
    else { AudioController.playTone('error'); document.getElementById('appContainer').classList.add('flash-error'); setTimeout(() => document.getElementById('appContainer').classList.remove('flash-error'), 400); }
    document.getElementById('statusArea').style.display = 'block';
    const u = userData[id] || { s: 0 }; renderStatusBtns(u.s);
}
function renderStatusBtns(s) { document.querySelectorAll('.s-btn').forEach(b => b.classList.remove('act-0', 'act-1', 'act-2')); if (s === 0) document.getElementById('btnRed').classList.add('act-0'); if (s === 1) document.getElementById('btnYellow').classList.add('act-1'); if (s === 2) document.getElementById('btnGreen').classList.add('act-2'); }
function setStatus(s) { renderStatusBtns(s); tempStatus = s; }
function saveAndClose() {
    if (!currentId) return; const t = Date.now();
    const u = userData[currentId] || { s: 0, interval: 0, ease: 2.5 };
    const quality = tempStatus === 2 ? 5 : (tempStatus === 1 ? 3 : 0);
    const result = GameEngine.calculateNextReview(u.interval || 0, u.ease || 2.5, quality);

    userData[currentId] = {
        s: tempStatus,
        n: document.getElementById('mNotes').value,
        t: t,
        nextReview: result.nextDate,
        interval: result.interval,
        ease: result.ease
    };
    localStorage.setItem('oxfordV7Data', JSON.stringify(userData));

    // Award XP for learning words
    if (tempStatus === 2 && userProfile) { // Green = Known
        const leveledUp = GameEngine.addXP(userProfile, GameEngine.XP_CORRECT);
        saveProfile();
        if (leveledUp) { showToast('🎉 Seviye Atladın!'); fireConfetti(); }
    }

    updateStats(); render(); closeModal();
}
function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }

// --- SETTINGS UI ---
function speakModal() { speakText(document.getElementById('mWord').innerText); }
function openLink(t) { window.open(t === 'google' ? `https://translate.google.com/?sl=en&tl=tr&text=${document.getElementById('mWord').innerText}` : `https://tureng.com/tr/turkce-ingilizce/${document.getElementById('mWord').innerText}`, '_blank'); }
function openProModal() { document.getElementById('proModalOverlay').classList.add('open'); }
function closeProModal() { document.getElementById('proModalOverlay').classList.remove('open'); showToast("💡 C1 kelimeler seni bekliyor!"); }
function upgradeToPro() { if (confirm("Satın alma başarılı mı?")) { localStorage.setItem("oxfordProUser", "true"); location.reload(); } }
function openSettings() { document.getElementById('settingsModalOverlay').classList.add('open'); }
function closeSettings() { document.getElementById('settingsModalOverlay').classList.remove('open'); }
function toggleAutoAudio() { autoAudio = !autoAudio; localStorage.setItem("autoAudio", autoAudio ? "1" : "0"); updateAudioBtn(); }
function updateAudioBtn() { document.getElementById('btnAutoAudio').innerText = autoAudio ? "AÇIK" : "KAPALI"; document.getElementById('btnAutoAudio').style.background = autoAudio ? "#22c55e" : "#333"; }
function exportData() { const d = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userData)); const a = document.createElement('a'); a.href = d; a.download = "oxford_backup_" + new Date().toISOString().slice(0, 10) + ".json"; a.click(); }
function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const data = JSON.parse(ev.target.result);
                if (typeof data !== 'object' || Array.isArray(data)) throw new Error('Geçersiz format');
                if (confirm(`${Object.keys(data).length} kelime verisi yüklenecek. Mevcut ilerlemeniz üzerine yazılacak. Emin misiniz?`)) {
                    userData = data;
                    localStorage.setItem('oxfordV7Data', JSON.stringify(userData));
                    showToast('✅ Yedek başarıyla geri yüklendi!');
                    updateStats(); render();
                }
            } catch (err) {
                showToast('⚠️ Dosya okunamadı: ' + err.message);
            }
        };
        reader.readAsText(file);
    };
    input.click();
}
function resetAllData() { if (confirm("Her şey silinecek?")) { localStorage.clear(); location.reload(); } }

window.init = init;
window.openModal = openModal;
window.closeModal = closeModal;
window.speakModal = speakModal;
window.openLink = openLink;
window.setStatus = setStatus;
window.saveAndClose = saveAndClose;
window.openProModal = openProModal;
window.closeProModal = closeProModal;
window.upgradeToPro = upgradeToPro;
window.openSettings = openSettings;
window.closeSettings = closeSettings;
window.toggleAutoAudio = toggleAutoAudio;
window.exportData = exportData;
window.importData = importData;
window.resetAllData = resetAllData;
window.setPack = setPack; // Pack logic
window.setFontSize = setFontSize; // Also here or core, ensuring global.
