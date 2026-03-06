// --- FLASHCARD MODE ---
let flashcardPool = [];
let currentFlashcardIndex = 0;

function startFlashcardMode() {
    flashcardPool = rawData.filter(w => { const u = userData[w.id] || { s: 0 }; return u.s < 2; });
    if (flashcardPool.length === 0) { alert("Çalışacak kelime yok!"); return; }
    flashcardPool.sort(() => Math.random() - 0.5); currentFlashcardIndex = 0;
    document.getElementById('mainHeader').style.display = 'none'; document.getElementById('grid').style.display = 'none'; document.getElementById('adBanner').style.display = 'none'; document.getElementById('flashcardView').style.display = 'flex';
    document.body.classList.add('mode-active'); loadFlashcard();
}
function stopFlashcardMode() {
    document.getElementById('flashcardView').style.display = 'none'; document.getElementById('mainHeader').style.display = 'flex'; document.getElementById('grid').style.display = 'grid';
    if (!User.isPro) document.getElementById('adBanner').style.display = 'flex';
    document.body.classList.remove('mode-active'); render();
}
function loadFlashcard() {
    if (currentFlashcardIndex >= flashcardPool.length) { AudioController.playTone('win'); fireConfetti(); stopFlashcardMode(); return; }
    const item = flashcardPool[currentFlashcardIndex];
    document.getElementById('fcCounter').innerText = `${currentFlashcardIndex + 1} / ${flashcardPool.length}`;
    document.getElementById('fcWord').innerText = item.w;

    let fm = Array.isArray(item.m) ? item.m.join(', ') : item.m;
    if (item.ex) {
        fm += `<div style="margin-top:20px; font-size:1.1rem; color:#bbb; font-weight:500; font-style:italic">"${item.ex.replace(/\*\*(.*?)\*\*/g, '<span style="color:#fbbf24">$1</span>')}"</div>`;
    }
    document.getElementById('fcMeaning').innerHTML = fm;

    document.getElementById('fcMeaning').style.display = 'none';
    document.getElementById('fcAnswer').style.display = 'none';
    document.getElementById('fcControls').style.display = 'none';
    if (autoAudio) speakText(item.w);
}
function flipCard() {
    AudioController.playTone('flip');
    document.getElementById('fcMeaning').style.display = 'block';
    document.getElementById('fcAnswer').style.display = 'block';
    document.getElementById('fcControls').style.display = 'flex';
}
function rateCard(s) {
    const item = flashcardPool[currentFlashcardIndex];
    const u = userData[item.id] || { s: 0, interval: 0, ease: 2.5 };
    const quality = s === 2 ? 5 : (s === 1 ? 3 : 0);
    const result = GameEngine.calculateNextReview(u.interval || 0, u.ease || 2.5, quality);
    userData[item.id] = { s: s, n: (u.n || ''), t: Date.now(), nextReview: result.nextDate, interval: result.interval, ease: result.ease };
    localStorage.setItem('oxfordV7Data', JSON.stringify(userData));
    if (s > 0) AudioController.playTone('success');

    // Award XP for green
    if (s === 2 && userProfile) {
        if (GameEngine.addXP(userProfile, GameEngine.XP_CORRECT)) {
            showToast('🎉 Seviye Atladın!'); fireConfetti();
        }
        saveProfile();
    }

    currentFlashcardIndex++; loadFlashcard();
}

// --- RANDOM MODE ---
let randomSessionCount = 0;
let currentRandomItem = null;

function startRandomMode() {
    if (rawData.length === 0) return;
    randomSessionCount = 0;
    document.getElementById('mainHeader').style.display = 'none'; document.getElementById('grid').style.display = 'none'; document.getElementById('adBanner').style.display = 'none';
    document.getElementById('randomView').style.display = 'flex';
    document.body.classList.add('mode-active');
    nextRandomWord();
}
function stopRandomMode() {
    document.getElementById('randomView').style.display = 'none'; document.getElementById('mainHeader').style.display = 'flex'; document.getElementById('grid').style.display = 'grid';
    if (!User.isPro) document.getElementById('adBanner').style.display = 'flex'; document.body.classList.remove('mode-active'); render();
}
function nextRandomWord() {
    randomSessionCount++; document.getElementById('rndCounter').innerText = `Soru ${randomSessionCount}`; document.getElementById('rndStatus').style.display = 'none';
    const btnGreen = document.getElementById('btnRndGreen'); btnGreen.disabled = false; btnGreen.style.opacity = "1";
    const unlockedPool = rawData;
    if (unlockedPool.length === 0) { alert("Kelime yok!"); return; }
    const r = Math.floor(Math.random() * unlockedPool.length);
    currentRandomItem = unlockedPool[r];
    document.getElementById('rndWord').innerText = currentRandomItem.w;
    if (autoAudio) speakText(currentRandomItem.w);
    generateRandomOptions(currentRandomItem);
}
function generateRandomOptions(item) {
    const box = document.getElementById('rndOpts'); box.innerHTML = '';
    const correctMeaning = Array.isArray(item.m) ? item.m.join(', ') : item.m;
    let opts = [{ t: correctMeaning, isCorrect: true }];
    let pool = rawData.filter(x => x.id !== item.id && x.c === item.c);
    if (pool.length < 3) pool = rawData.filter(x => x.id !== item.id);
    for (let i = 0; i < 3; i++) { if (pool.length > 0) { const r = Math.floor(Math.random() * pool.length); const w = pool[r]; opts.push({ t: Array.isArray(w.m) ? w.m.join(', ') : w.m, isCorrect: false }); pool.splice(r, 1); } }
    opts.sort(() => Math.random() - 0.5);
    opts.forEach(o => { const btn = document.createElement('div'); btn.className = 'rnd-btn'; btn.innerText = o.t; btn.onclick = () => handleRandomChoice(btn, o.isCorrect); box.appendChild(btn); });
}
function handleRandomChoice(btn, isCorrect) {
    const btns = document.querySelectorAll('.rnd-btn');
    btns.forEach(b => {
        b.style.pointerEvents = 'none';
        if (b === btn && !isCorrect) b.classList.add('wrong');
        if (b.innerText === (Array.isArray(currentRandomItem.m) ? currentRandomItem.m.join(', ') : currentRandomItem.m) || b === btn && isCorrect) b.classList.add('correct');
    });

    if (!isCorrect) {
        AudioController.playTone('error');
        const btnGreen = document.getElementById('btnRndGreen'); btnGreen.disabled = true; btnGreen.style.opacity = "0.3";

        if (GameEngine.loseHeart(userProfile)) {
            showToast("💔 Yanlış cevap! -1 Can");
            document.getElementById('appContainer').classList.add('flash-error');
            setTimeout(() => document.getElementById('appContainer').classList.remove('flash-error'), 400);
        } else {
            showToast("💔 Canın kalmadı!");
            // TODO: Handle Game Over logic if needed
        }
        saveProfile();

    } else {
        AudioController.playTone('success');
        GameEngine.addXP(userProfile, GameEngine.XP_CORRECT);
        showToast(`✨ +${GameEngine.XP_CORRECT} XP`);
        saveProfile();
    }
    document.getElementById('rndStatus').style.display = 'block';
}
function rateRandomCard(status) {
    if (currentRandomItem) {
        const u = userData[currentRandomItem.id] || { s: 0, interval: 0, ease: 2.5 };
        const quality = status === 2 ? 5 : (status === 1 ? 3 : 0);
        const result = GameEngine.calculateNextReview(u.interval || 0, u.ease || 2.5, quality);
        userData[currentRandomItem.id] = { s: status, n: (u.n || ''), t: Date.now(), nextReview: result.nextDate, interval: result.interval, ease: result.ease };
        localStorage.setItem('oxfordV7Data', JSON.stringify(userData));
    }
    setTimeout(nextRandomWord, 200);
}

// --- GRIND MODE ---
let grindQueue = [];
let grindStreak = 0;
let grindTotalInitial = 0;
let startX = 0, currentX = 0, isDragging = false, dragStartTime = 0;

function startGrindMode() {
    if (!User.isPro) { openProModal(); return; }
    const reds = rawData.filter(w => (userData[w.id]?.s || 0) === 0);
    const yellows = rawData.filter(w => (userData[w.id]?.s || 0) === 1);
    grindQueue = [...reds, ...yellows]; grindStreak = 0;
    if (grindQueue.length > 20) grindQueue = grindQueue.slice(0, 20);
    grindTotalInitial = grindQueue.length;
    if (grindQueue.length === 0) { alert("Süper! Zorlandığın kelime yok."); return; }
    document.getElementById('grindOverlay').style.display = 'flex';
    document.body.classList.add('mode-active');
    updateGrindProgress(); loadGrindCard(); initSwipeEvents();
}
function stopGrindMode() {
    document.getElementById('grindOverlay').style.display = 'none';
    document.body.classList.remove('mode-active');
    cleanupSwipeEvents();
    render();
}
function loadGrindCard() {
    if (grindQueue.length === 0) { AudioController.playTone('win'); fireConfetti(); alert("Bitti! Harikasın 🔥"); stopGrindMode(); return; }
    const item = grindQueue[0];
    document.getElementById('grindWord').innerText = item.w;

    // Meaning + Context
    let meaningHTML = Array.isArray(item.m) ? item.m.join(', ') : item.m;
    if (item.ex) {
        meaningHTML += `<div style="margin-top:20px; font-size:1rem; color:#ccc; font-weight:500; font-style:italic">"${item.ex.replace(/\*\*(.*?)\*\*/g, '<span style="color:#fbbf24">$1</span>')}"</div>`;
    }
    document.getElementById('grindMeaning').innerHTML = meaningHTML;

    document.getElementById('grindStreakVal').innerText = grindStreak;
    document.getElementById('grindLeft').innerText = `Kalan: ${grindQueue.length}`;
    updateGrindProgress();
    const card = document.getElementById('grindCard');
    card.className = "grind-card"; card.style.transform = "";
    document.querySelector('.swipe-overlay.nope').style.opacity = 0;
    document.querySelector('.swipe-overlay.yeah').style.opacity = 0;
    document.getElementById('grindCard').classList.remove('flipped'); // Reset flip
    if (autoAudio) speakText(item.w);
}
function updateGrindProgress() { const done = grindTotalInitial - grindQueue.length; const pct = (done / grindTotalInitial) * 100; document.getElementById('grindProgress').style.width = pct + "%"; }
function rateGrind(status) {
    const item = grindQueue[0];

    const u = userData[item.id] || { s: 0, interval: 0, ease: 2.5 };
    const quality = status === 2 ? 5 : (status === 1 ? 3 : 0);
    const result = GameEngine.calculateNextReview(u.interval || 0, u.ease || 2.5, quality);

    userData[item.id] = {
        s: status,
        n: u.n || '',
        t: Date.now(),
        nextReview: result.nextDate,
        interval: result.interval,
        ease: result.ease
    };
    localStorage.setItem('oxfordV7Data', JSON.stringify(userData));

    if (status === 2) {
        AudioController.playTone('success');
        document.getElementById('grindCard').classList.add('swiping-right');
        grindQueue.shift();
        grindStreak++;

        const bonus = grindStreak > 5 ? GameEngine.XP_BONUS_STREAK : 0;
        if (GameEngine.addXP(userProfile, GameEngine.XP_CORRECT + bonus)) {
            showToast("🆙 SEVİYE ATLADIN!");
            fireConfetti();
        }
        saveProfile();

    } else if (status === 0) {
        AudioController.playTone('error');
        document.getElementById('grindCard').classList.add('shaking');
        const failedItem = grindQueue.shift();
        grindQueue.push(failedItem);
        grindStreak = 0;

        if (GameEngine.loseHeart(userProfile)) {
            showToast("💔 -1 Can");
        }
        saveProfile();
    } else {
        document.getElementById('grindCard').classList.add('swiping-right');
        grindQueue.shift();
    }

    setTimeout(loadGrindCard, 400);
}

// Swipe Logic — stored handlers to prevent memory leak
let swipeHandlers = null;

function initSwipeEvents() {
    cleanupSwipeEvents(); // Remove any previous listeners
    const card = document.getElementById('grindCard');

    const onStartDrag = (e) => {
        // Tap-to-flip on short touch
        if (e.type === 'touchstart' || e.type === 'mousedown') {
            isDragging = true;
            startX = e.pageX || e.touches[0].pageX;
            dragStartTime = Date.now();
            card.classList.remove('animating');
        }
    };
    const onMoveDrag = (e) => {
        if (!isDragging) return;
        currentX = (e.pageX || e.touches[0].pageX) - startX;
        const rotate = currentX * 0.1;
        card.style.transform = `translateX(${currentX}px) rotate(${rotate}deg)`;
        const opacity = Math.min(Math.abs(currentX) / 100, 1);
        if (currentX > 0) document.querySelector('.swipe-overlay.yeah').style.opacity = opacity;
        else document.querySelector('.swipe-overlay.nope').style.opacity = opacity;
    };
    const onEndDrag = (e) => {
        if (!isDragging) return;
        isDragging = false;
        const elapsed = Date.now() - dragStartTime;

        card.classList.add('animating');
        if (Math.abs(currentX) < 15 && elapsed < 300) {
            // Short tap with no swipe → flip card
            card.classList.toggle('flipped');
            card.style.transform = '';
            document.querySelector('.swipe-overlay.nope').style.opacity = 0;
            document.querySelector('.swipe-overlay.yeah').style.opacity = 0;
        } else if (currentX > 100) {
            card.style.transform = `translateX(500px) rotate(30deg)`;
            rateGrind(2);
        } else if (currentX < -100) {
            card.style.transform = `translateX(-500px) rotate(-30deg)`;
            rateGrind(0);
        } else {
            card.style.transform = '';
            document.querySelector('.swipe-overlay.nope').style.opacity = 0;
            document.querySelector('.swipe-overlay.yeah').style.opacity = 0;
        }
        currentX = 0;
    };

    card.addEventListener('mousedown', onStartDrag);
    card.addEventListener('touchstart', onStartDrag);
    document.addEventListener('mousemove', onMoveDrag);
    document.addEventListener('touchmove', onMoveDrag);
    document.addEventListener('mouseup', onEndDrag);
    document.addEventListener('touchend', onEndDrag);

    swipeHandlers = { card, onStartDrag, onMoveDrag, onEndDrag };
}

function cleanupSwipeEvents() {
    if (!swipeHandlers) return;
    const { card, onStartDrag, onMoveDrag, onEndDrag } = swipeHandlers;
    card.removeEventListener('mousedown', onStartDrag);
    card.removeEventListener('touchstart', onStartDrag);
    document.removeEventListener('mousemove', onMoveDrag);
    document.removeEventListener('touchmove', onMoveDrag);
    document.removeEventListener('mouseup', onEndDrag);
    document.removeEventListener('touchend', onEndDrag);
    swipeHandlers = null;
}

// Global
window.startFlashcardMode = startFlashcardMode;
window.stopFlashcardMode = stopFlashcardMode;
window.flipCard = flipCard;
window.rateCard = rateCard;
window.startRandomMode = startRandomMode;
window.stopRandomMode = stopRandomMode;
window.rateRandomCard = rateRandomCard;
window.startGrindMode = startGrindMode;
window.stopGrindMode = stopGrindMode;
window.rateGrind = rateGrind;
