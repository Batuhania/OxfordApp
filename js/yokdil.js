// --- YÖKDİL STUDY MODES ---

let yokdilMode = null; // 'context', 'reverse', 'family', 'cloze', 'completion', 'translation'
let yokdilPool = [];
let yokdilIndex = 0;
let yokdilCorrect = 0;
let yokdilTotal = 0;
let clozeCurrentBlank = 0; // For cloze test sub-question tracking

// =============================================
// SENTENCE PACK LOADER
// =============================================
let sentencePacks = {};
let sentencePacksLoaded = false;

async function loadSentencePacks() {
    if (sentencePacksLoaded) return;
    const packFiles = [
        'sentence_pack_v1.json', 'sentence_pack_v2_bc.json', 'sentence_pack_v3_def.json',
        'sentence_pack_v4_ghi.json', 'sentence_pack_v5_jklm.json', 'sentence_pack_v6_nopqr.json',
        'sentence_pack_v7_stuvwxyz.json', 'sentence_pack_level_b1.json', 'sentence_pack_level_b2.json',
        'sentence_pack_level_c1.json'
    ];

    for (const file of packFiles) {
        try {
            const resp = await fetch(`tools/${file}`);
            if (resp.ok) {
                const data = await resp.json();
                Object.assign(sentencePacks, data);
            }
        } catch (e) { console.warn('Pack load failed:', file, e); }
    }
    sentencePacksLoaded = true;
    console.log(`Loaded ${Object.keys(sentencePacks).length} sentence pack entries`);
}

// =============================================
// YOKDIL MODE SELECTOR MENU
// =============================================
function openYokdilMenu() {
    document.getElementById('yokdilMenuOverlay').classList.add('open');
}

function closeYokdilMenu() {
    document.getElementById('yokdilMenuOverlay').classList.remove('open');
}

// =============================================
// SHARED: Enter / Exit YÖKDİL mode
// =============================================
function enterYokdilMode() {
    document.getElementById('mainHeader').style.display = 'none';
    document.getElementById('grid').style.display = 'none';
    document.getElementById('adBanner').style.display = 'none';
    document.getElementById('yokdilView').style.display = 'flex';
    document.body.classList.add('mode-active');
}

function exitYokdilMode() {
    document.getElementById('yokdilView').style.display = 'none';
    document.getElementById('mainHeader').style.display = 'flex';
    document.getElementById('grid').style.display = 'grid';
    document.body.classList.remove('mode-active');
    yokdilMode = null;
    render();
}

// =============================================
// MOD 1: BAĞLAMDAN TAHMİN (CONTEXT CLUE)
// =============================================
async function startContextMode() {
    closeYokdilMenu();
    await loadSentencePacks();

    // Build pool: words that have sentence data
    yokdilPool = rawData.filter(item => {
        const packEntry = sentencePacks[item.w.toLowerCase()];
        return packEntry && packEntry.ex;
    });

    if (yokdilPool.length < 10) {
        // Fallback: use dictionary's own ex field
        yokdilPool = rawData.filter(item => item.ex);
    }

    yokdilPool.sort(() => Math.random() - 0.5);
    if (yokdilPool.length > 30) yokdilPool = yokdilPool.slice(0, 30);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = yokdilPool.length;
    yokdilMode = 'context';

    enterYokdilMode();
    loadYokdilQuestion();
}

// =============================================
// MOD 2: TERS QUIZ (TR → EN)
// =============================================
function startReverseMode() {
    closeYokdilMenu();

    yokdilPool = rawData.filter(item => item.m && item.m.length > 0);
    yokdilPool.sort(() => Math.random() - 0.5);
    if (yokdilPool.length > 30) yokdilPool = yokdilPool.slice(0, 30);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = yokdilPool.length;
    yokdilMode = 'reverse';

    enterYokdilMode();
    loadYokdilQuestion();
}

// =============================================
// MOD 3: KELIME AİLESİ (WORD FAMILY)
// =============================================
function startWordFamilyMode() {
    closeYokdilMenu();

    // Build word families from dictionary
    const families = buildWordFamilies();
    yokdilPool = families.filter(f => f.members.length >= 2);
    yokdilPool.sort(() => Math.random() - 0.5);
    if (yokdilPool.length > 25) yokdilPool = yokdilPool.slice(0, 25);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = yokdilPool.length;
    yokdilMode = 'family';

    enterYokdilMode();
    loadYokdilQuestion();
}

function buildWordFamilies() {
    const posLabels = { n: 'İsim', v: 'Fiil', adj: 'Sıfat', adv: 'Zarf' };
    const families = [];
    const used = new Set();

    rawData.forEach(item => {
        if (used.has(item.id) || !item.pos) return;
        const root = item.w.replace(/(ly|tion|sion|ment|ness|able|ible|ful|less|ing|ed|er|est|ity|ous|ive|al|ance|ence)$/i, '');
        if (root.length < 3) return;

        const members = rawData.filter(other => {
            if (used.has(other.id) || !other.pos) return false;
            return other.w.startsWith(root) && other.w.length <= root.length + 7;
        });

        if (members.length >= 2) {
            members.forEach(m => used.add(m.id));
            families.push({
                root: root,
                members: members.map(m => ({
                    id: m.id, w: m.w, pos: m.pos,
                    posLabel: posLabels[m.pos] || m.pos,
                    m: Array.isArray(m.m) ? m.m.join(', ') : m.m
                }))
            });
        }
    });

    return families;
}

// =============================================
// QUESTION LOADER (UNIVERSAL)
// =============================================
function loadYokdilQuestion() {
    if (yokdilIndex >= yokdilPool.length) {
        showYokdilResults();
        return;
    }

    const container = document.getElementById('yokdilContent');
    const counter = document.getElementById('yokdilCounter');
    const scoreEl = document.getElementById('yokdilScore');

    counter.innerText = `${yokdilIndex + 1} / ${yokdilTotal}`;
    scoreEl.innerText = `✅ ${yokdilCorrect}`;

    if (yokdilMode === 'context') {
        renderContextQuestion(container);
    } else if (yokdilMode === 'reverse') {
        renderReverseQuestion(container);
    } else if (yokdilMode === 'family') {
        renderFamilyQuestion(container);
    } else if (yokdilMode === 'cloze') {
        renderClozeQuestion(container);
    } else if (yokdilMode === 'completion') {
        renderCompletionQuestion(container);
    } else if (yokdilMode === 'translation') {
        renderTranslationQuestion(container);
    } else if (yokdilMode === 'connector') {
        renderConnectorQuestion(container);
    } else if (yokdilMode === 'phrasal') {
        renderPhrasalQuestion(container);
    } else if (yokdilMode === 'exambank') {
        renderExamBankQuestion(container);
    } else if (yokdilMode === 'synonym') {
        renderSynonymQuestion(container);
    } else if (yokdilMode === 'polarity') {
        renderPolarityQuestion(container);
    } else if (yokdilMode === 'collocation') {
        renderCollocationQuestion(container);
    }
}

// =============================================
// RENDER: CONTEXT CLUE
// =============================================
function renderContextQuestion(container) {
    const item = yokdilPool[yokdilIndex];
    const packEntry = sentencePacks[item.w.toLowerCase()];

    let sentence, translation;
    if (packEntry && packEntry.ex) {
        sentence = packEntry.ex;
        translation = packEntry.tr;
    } else {
        sentence = item.ex;
        translation = item.tr || '';
    }

    // Replace the word with blanks
    const blankSentence = sentence.replace(/\*\*(.*?)\*\*/g, '________');
    const highlightedSentence = sentence.replace(/\*\*(.*?)\*\*/g, '<span class="highlight-word">$1</span>');

    // Generate options (1 correct + 3 wrong from same CEFR)
    const options = generateOptions(item, rawData);

    container.innerHTML = `
        <div class="yokdil-prompt">📖 Boşluğa uygun kelimeyi seç:</div>
        <div class="yokdil-sentence">${blankSentence}</div>
        <div class="yokdil-options" id="yokdilOpts"></div>
        <div class="yokdil-feedback" id="yokdilFeedback" style="display:none">
            <div class="yokdil-correct-sentence">${highlightedSentence}</div>
            ${translation ? `<div class="yokdil-translation">${translation.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>` : ''}
            <div class="yokdil-meaning">${Array.isArray(item.m) ? item.m.join(', ') : item.m}</div>
        </div>
    `;

    const optsContainer = document.getElementById('yokdilOpts');
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'yokdil-opt-btn';
        btn.innerText = opt.w;
        btn.onclick = () => handleYokdilAnswer(btn, opt.isCorrect, optsContainer);
        optsContainer.appendChild(btn);
    });
}

// =============================================
// RENDER: REVERSE QUIZ (TR → EN)
// =============================================
function renderReverseQuestion(container) {
    const item = yokdilPool[yokdilIndex];
    const meaning = Array.isArray(item.m) ? item.m.join(', ') : item.m;

    // Generate options
    const options = generateOptions(item, rawData);

    container.innerHTML = `
        <div class="yokdil-prompt">🔄 Bu Türkçe anlama karşılık gelen İngilizce kelime hangisi?</div>
        <div class="yokdil-turkish-word">${meaning}</div>
        ${item.ex ? `<div class="yokdil-hint-text">💡 İpucu: ${item.ex.replace(/\*\*(.*?)\*\*/g, '______')}</div>` : ''}
        <div class="yokdil-options" id="yokdilOpts"></div>
        <div class="yokdil-feedback" id="yokdilFeedback" style="display:none">
            <div class="yokdil-answer-word">${item.w}</div>
            ${item.ph ? `<div class="yokdil-ipa">${item.ph}</div>` : ''}
            ${item.ex ? `<div class="yokdil-correct-sentence">${item.ex.replace(/\*\*(.*?)\*\*/g, '<span class="highlight-word">$1</span>')}</div>` : ''}
        </div>
    `;

    const optsContainer = document.getElementById('yokdilOpts');
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'yokdil-opt-btn';
        btn.innerText = opt.w;
        btn.onclick = () => handleYokdilAnswer(btn, opt.isCorrect, optsContainer);
        optsContainer.appendChild(btn);
    });
}

// =============================================
// RENDER: WORD FAMILY
// =============================================
function renderFamilyQuestion(container) {
    const family = yokdilPool[yokdilIndex];
    const posLabels = { n: 'İsim (Noun)', v: 'Fiil (Verb)', adj: 'Sıfat (Adjective)', adv: 'Zarf (Adverb)' };

    // Pick a random member to ask about
    const targetMember = family.members[Math.floor(Math.random() * family.members.length)];
    const questionPos = posLabels[targetMember.pos] || targetMember.pos;

    // Generate options from family member words + some random distractors
    let options = [{ w: targetMember.w, isCorrect: true }];
    const others = family.members.filter(m => m.id !== targetMember.id);
    others.forEach(o => { if (options.length < 4) options.push({ w: o.w, isCorrect: false }); });

    // Fill remaining with random words
    const randomPool = rawData.filter(r => !family.members.some(m => m.id === r.id));
    while (options.length < 4 && randomPool.length > 0) {
        const r = Math.floor(Math.random() * randomPool.length);
        options.push({ w: randomPool[r].w, isCorrect: false });
        randomPool.splice(r, 1);
    }
    options.sort(() => Math.random() - 0.5);

    container.innerHTML = `
        <div class="yokdil-prompt">👨‍👩‍👧 Kelime Ailesi — ${questionPos} formu hangisi?</div>
        <div class="yokdil-family-root">Kök: <strong>${family.root}...</strong></div>
        <div class="yokdil-family-members">
            ${family.members.map(m => `<span class="family-tag ${m.id === targetMember.id ? 'target' : ''}">${m.posLabel}</span>`).join(' ')}
        </div>
        <div class="yokdil-options" id="yokdilOpts"></div>
        <div class="yokdil-feedback" id="yokdilFeedback" style="display:none">
            <div class="yokdil-family-answer">
                ${family.members.map(m => `<div class="family-answer-item"><strong>${m.w}</strong> <span class="family-pos">(${m.posLabel})</span> — ${m.m}</div>`).join('')}
            </div>
        </div>
    `;

    const optsContainer = document.getElementById('yokdilOpts');
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'yokdil-opt-btn';
        btn.innerText = opt.w;
        btn.onclick = () => handleYokdilAnswer(btn, opt.isCorrect, optsContainer);
        optsContainer.appendChild(btn);
    });
}

// =============================================
// SHARED: Generate 4 options
// =============================================
function generateOptions(correctItem, pool) {
    let opts = [{ w: correctItem.w, isCorrect: true }];
    let candidates = pool.filter(x => x.id !== correctItem.id && x.c === correctItem.c && x.pos === correctItem.pos);
    if (candidates.length < 3) candidates = pool.filter(x => x.id !== correctItem.id && x.c === correctItem.c);
    if (candidates.length < 3) candidates = pool.filter(x => x.id !== correctItem.id);

    for (let i = 0; i < 3; i++) {
        if (candidates.length > 0) {
            const r = Math.floor(Math.random() * candidates.length);
            opts.push({ w: candidates[r].w, isCorrect: false });
            candidates.splice(r, 1);
        }
    }
    opts.sort(() => Math.random() - 0.5);
    return opts;
}

// =============================================
// SHARED: Handle Answer
// =============================================
function handleYokdilAnswer(btn, isCorrect, container) {
    const allBtns = container.querySelectorAll('.yokdil-opt-btn');
    allBtns.forEach(b => b.style.pointerEvents = 'none');

    if (isCorrect) {
        btn.classList.add('correct');
        yokdilCorrect++;
        AudioController.playTone('success');

        if (userProfile) {
            GameEngine.addXP(userProfile, GameEngine.XP_CORRECT);
            saveProfile();
        }
    } else {
        btn.classList.add('wrong');
        AudioController.playTone('error');

        // Highlight the correct answer
        const correctWord = yokdilMode === 'family'
            ? null // Family mode: find correct via data
            : yokdilPool[yokdilIndex].w;

        allBtns.forEach(b => {
            if (b.innerText === correctWord || b.dataset.correct === 'true') {
                b.classList.add('correct');
            }
        });

        if (userProfile) {
            GameEngine.loseHeart(userProfile);
            saveProfile();
        }

        // Track weakness
        if (window.WeaknessTracker) {
            const item = yokdilPool[yokdilIndex];
            WeaknessTracker.addWrong({
                exam: yokdilMode,
                no: yokdilIndex + 1,
                type: yokdilMode === 'family' ? 'word_family' : 'vocabulary',
                cat: yokdilMode === 'context' ? 'Bağlamdan Tahmin' : yokdilMode === 'reverse' ? 'Ters Quiz' : 'Kelime Ailesi',
                stem: item?.w || item?.base || 'Kelime sorusu'
            });
        }
    }

    // Show feedback
    document.getElementById('yokdilFeedback').style.display = 'block';
    document.getElementById('yokdilScore').innerText = `✅ ${yokdilCorrect}`;

    // Update SRS for the word
    if (yokdilMode !== 'family') {
        const item = yokdilPool[yokdilIndex];
        const u = userData[item.id] || { s: 0, interval: 0, ease: 2.5 };
        const quality = isCorrect ? 5 : 0;
        const result = GameEngine.calculateNextReview(u.interval || 0, u.ease || 2.5, quality);
        userData[item.id] = {
            s: isCorrect ? Math.max(u.s, 1) : 0,
            n: u.n || '',
            t: Date.now(),
            nextReview: result.nextDate,
            interval: result.interval,
            ease: result.ease
        };
        localStorage.setItem('oxfordV7Data', JSON.stringify(userData));
    }

    // Manual next button
    const fb = document.getElementById('yokdilFeedback');
    const nextBtn = document.createElement('button');
    nextBtn.className = 'yokdil-opt-btn';
    nextBtn.style.cssText = 'margin-top:12px;background:linear-gradient(135deg,#6d28d9,#a855f7);color:white;font-weight:700;padding:14px;font-size:1rem;text-align:center';
    nextBtn.textContent = 'Sonraki Soru →';
    nextBtn.onclick = () => { yokdilIndex++; loadYokdilQuestion(); };
    fb.appendChild(nextBtn);
}

// =============================================
// RESULTS SCREEN
// =============================================
function showYokdilResults() {
    const container = document.getElementById('yokdilContent');
    const pct = Math.round((yokdilCorrect / yokdilTotal) * 100);
    const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : pct >= 40 ? '📚' : '💪';
    const msg = pct >= 80 ? 'Harika! YÖKDİL\'e hazırsın!' :
        pct >= 60 ? 'İyi gidiyorsun, devam et!' :
            pct >= 40 ? 'Biraz daha çalışman gerek.' : 'Vazgeçme, tekrar dene!';

    container.innerHTML = `
        <div class="yokdil-results">
            <div class="yokdil-result-emoji">${emoji}</div>
            <div class="yokdil-result-score">${yokdilCorrect} / ${yokdilTotal}</div>
            <div class="yokdil-result-pct">%${pct}</div>
            <div class="yokdil-result-msg">${msg}</div>
            <button class="btn btn-primary" style="width:100%; padding:16px; margin-top:20px; font-size:1.1rem" onclick="exitYokdilMode()">Ana Sayfaya Dön</button>
        </div>
    `;

    if (pct >= 80) fireConfetti();
    updateStats();
}

// =============================================
// MOD 4: CLOZE TEST
// =============================================
function startClozeMode() {
    closeYokdilMenu();
    yokdilPool = [...YokdilClozeTests];
    yokdilPool.sort(() => Math.random() - 0.5);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = yokdilPool.reduce((sum, p) => sum + p.blanks.length, 0);
    yokdilMode = 'cloze';
    clozeCurrentBlank = 0;
    enterYokdilMode();
    loadYokdilQuestion();
}

function renderClozeQuestion(container) {
    const paragraph = yokdilPool[yokdilIndex];
    if (!paragraph) { showYokdilResults(); return; }
    const blank = paragraph.blanks[clozeCurrentBlank];
    if (!blank) {
        yokdilIndex++;
        clozeCurrentBlank = 0;
        loadYokdilQuestion();
        return;
    }

    // Build paragraph HTML with blanks
    let paraHTML = paragraph.text;
    paragraph.blanks.forEach((b, i) => {
        const tag = `___${b.id}___`;
        if (i < clozeCurrentBlank) {
            // Already answered — show the word in green
            paraHTML = paraHTML.replace(tag, `<span class="cloze-filled">${b.correct}</span>`);
        } else if (i === clozeCurrentBlank) {
            // Current blank — highlight
            paraHTML = paraHTML.replace(tag, `<span class="cloze-active">( ${b.id} )</span>`);
        } else {
            // Not yet answered
            paraHTML = paraHTML.replace(tag, `<span class="cloze-blank">( ${b.id} )</span>`);
        }
    });

    // Shuffle options
    const opts = [...blank.opts].sort(() => Math.random() - 0.5);

    container.innerHTML = `
        <div class="yokdil-prompt">🧩 CLOZE TEST — ${paragraph.title}</div>
        <div class="yokdil-cloze-para">${paraHTML}</div>
        <div class="yokdil-cloze-q">Boşluk <strong>(${blank.id})</strong> için doğru kelimeyi seçin:</div>
        <div class="yokdil-options" id="yokdilOpts"></div>
        <div class="yokdil-feedback" id="yokdilFeedback" style="display:none">
            <div class="yokdil-meaning">✅ Doğru cevap: <strong>${blank.correct}</strong></div>
        </div>
    `;

    const optsContainer = document.getElementById('yokdilOpts');
    opts.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'yokdil-opt-btn';
        btn.innerText = opt;
        const isCorrect = opt === blank.correct;
        btn.onclick = () => handleClozeAnswer(btn, isCorrect, optsContainer, blank.correct);
        optsContainer.appendChild(btn);
    });

    // Update counter
    const answered = yokdilPool.slice(0, yokdilIndex).reduce((s, p) => s + p.blanks.length, 0) + clozeCurrentBlank;
    document.getElementById('yokdilCounter').innerText = `${answered + 1} / ${yokdilTotal}`;
}

function handleClozeAnswer(btn, isCorrect, container, correctWord) {
    const allBtns = container.querySelectorAll('.yokdil-opt-btn');
    allBtns.forEach(b => b.style.pointerEvents = 'none');

    if (isCorrect) {
        btn.classList.add('correct');
        yokdilCorrect++;
        AudioController.playTone('success');
        if (userProfile) { GameEngine.addXP(userProfile, GameEngine.XP_CORRECT); saveProfile(); }
    } else {
        btn.classList.add('wrong');
        AudioController.playTone('error');
        allBtns.forEach(b => { if (b.innerText === correctWord) b.classList.add('correct'); });
        if (userProfile) { GameEngine.loseHeart(userProfile); saveProfile(); }

        // Track weakness
        if (window.WeaknessTracker) {
            const paragraph = yokdilPool[yokdilIndex];
            WeaknessTracker.addWrong({
                exam: 'cloze',
                no: yokdilIndex + 1,
                type: 'cloze',
                cat: 'Cloze Test',
                stem: paragraph?.text?.substring(0, 80) || 'Cloze sorusu'
            });
        }
    }

    document.getElementById('yokdilFeedback').style.display = 'block';
    document.getElementById('yokdilScore').innerText = `✅ ${yokdilCorrect}`;

    // Manual next button
    const fb = document.getElementById('yokdilFeedback');
    const nextBtn = document.createElement('button');
    nextBtn.className = 'yokdil-opt-btn';
    nextBtn.style.cssText = 'margin-top:12px;background:linear-gradient(135deg,#6d28d9,#a855f7);color:white;font-weight:700;padding:14px;font-size:1rem;text-align:center';
    nextBtn.textContent = 'Sonraki →';
    nextBtn.onclick = () => {
        clozeCurrentBlank++;
        const paragraph = yokdilPool[yokdilIndex];
        if (clozeCurrentBlank >= paragraph.blanks.length) {
            yokdilIndex++;
            clozeCurrentBlank = 0;
        }
        loadYokdilQuestion();
    };
    fb.appendChild(nextBtn);
}

// =============================================
// MOD 5: CÜMLE TAMAMLAMA
// =============================================
function startCompletionMode() {
    closeYokdilMenu();
    yokdilPool = [...YokdilCompletions];
    yokdilPool.sort(() => Math.random() - 0.5);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = yokdilPool.length;
    yokdilMode = 'completion';
    enterYokdilMode();
    loadYokdilQuestion();
}

function renderCompletionQuestion(container) {
    const q = yokdilPool[yokdilIndex];
    if (!q) { showYokdilResults(); return; }

    const isConnectorType = q.type === 'connector';
    const opts = [...q.opts].sort(() => Math.random() - 0.5);

    container.innerHTML = `
        <div class="yokdil-prompt">📝 CÜMLE TAMAMLAMA</div>
        <div class="yokdil-sentence">${q.stem}</div>
        ${isConnectorType ? '<div class="yokdil-hint-text">💡 Doğru bağlacı seçin</div>' : ''}
        <div class="yokdil-options" id="yokdilOpts"></div>
        <div class="yokdil-feedback" id="yokdilFeedback" style="display:none">
            <div class="yokdil-correct-sentence">${q.stem.replace('___', '<span class="highlight-word">' + q.correct + '</span>')}</div>
            ${q.connector ? '<div class="yokdil-translation">Bağlaç türü: ' + q.connector + '</div>' : ''}
        </div>
    `;

    const optsContainer = document.getElementById('yokdilOpts');
    opts.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'yokdil-opt-btn';
        if (!isConnectorType) btn.style.fontSize = '0.95rem';
        btn.innerText = opt;
        const isCorrect = opt === q.correct;
        btn.onclick = () => handleCompletionAnswer(btn, isCorrect, optsContainer, q.correct);
        optsContainer.appendChild(btn);
    });
}

function handleCompletionAnswer(btn, isCorrect, container, correctAnswer) {
    const allBtns = container.querySelectorAll('.yokdil-opt-btn');
    allBtns.forEach(b => b.style.pointerEvents = 'none');

    if (isCorrect) {
        btn.classList.add('correct');
        yokdilCorrect++;
        AudioController.playTone('success');
        if (userProfile) { GameEngine.addXP(userProfile, GameEngine.XP_CORRECT); saveProfile(); }
    } else {
        btn.classList.add('wrong');
        AudioController.playTone('error');
        allBtns.forEach(b => { if (b.innerText === correctAnswer) b.classList.add('correct'); });
        if (userProfile) { GameEngine.loseHeart(userProfile); saveProfile(); }

        // Track weakness
        if (window.WeaknessTracker) {
            const q = yokdilPool[yokdilIndex];
            const modeTypeMap = {
                'completion': 'completion', 'connector': 'connector', 'phrasal': 'phrasal_verb',
                'synonym': 'synonym', 'polarity': 'polarity', 'collocation': 'collocation'
            };
            const modeCatMap = {
                'completion': 'Cümle Tamamlama', 'connector': 'Bağlaç', 'phrasal': 'Phrasal Verb',
                'synonym': 'Eş Anlam', 'polarity': 'Polarite', 'collocation': 'Collocation'
            };
            WeaknessTracker.addWrong({
                exam: yokdilMode,
                no: yokdilIndex + 1,
                type: modeTypeMap[yokdilMode] || yokdilMode,
                cat: modeCatMap[yokdilMode] || yokdilMode,
                stem: q?.stem || q?.w || q?.en || 'Soru'
            });
        }
    }

    document.getElementById('yokdilFeedback').style.display = 'block';
    document.getElementById('yokdilScore').innerText = `✅ ${yokdilCorrect}`;

    // Manual next button
    const fb = document.getElementById('yokdilFeedback');
    const nextBtn = document.createElement('button');
    nextBtn.className = 'yokdil-opt-btn';
    nextBtn.style.cssText = 'margin-top:12px;background:linear-gradient(135deg,#6d28d9,#a855f7);color:white;font-weight:700;padding:14px;font-size:1rem;text-align:center';
    nextBtn.textContent = 'Sonraki Soru →';
    nextBtn.onclick = () => { yokdilIndex++; loadYokdilQuestion(); };
    fb.appendChild(nextBtn);
}

// =============================================
// MOD 6: ÇEVİRİ (EN↔TR)
// =============================================
async function startTranslationMode() {
    closeYokdilMenu();
    await loadSentencePacks();

    // Build translation pairs from sentence packs + dictionary
    yokdilPool = [];
    const usedWords = new Set();

    // First: use YÖKDİL words that have collocations for richer content
    YokdilWords.forEach(yw => {
        if (usedWords.size >= 20) return;
        const dictEntry = rawData.find(r => r.w.toLowerCase() === yw.w.toLowerCase());
        if (dictEntry && dictEntry.ex && dictEntry.tr) {
            usedWords.add(yw.w);
            yokdilPool.push({
                en: dictEntry.ex.replace(/\*\*(.*?)\*\*/g, '$1'),
                tr: dictEntry.tr.replace(/\*\*(.*?)\*\*/g, '$1'),
                word: yw.w,
                meaning: yw.m,
                direction: Math.random() > 0.5 ? 'en2tr' : 'tr2en'
            });
        }
    });

    // Fill rest from sentence packs
    Object.entries(sentencePacks).forEach(([word, entry]) => {
        if (usedWords.size >= 30 || usedWords.has(word)) return;
        if (entry.ex && entry.tr) {
            usedWords.add(word);
            const dictEntry = rawData.find(r => r.w.toLowerCase() === word.toLowerCase());
            yokdilPool.push({
                en: entry.ex.replace(/\*\*(.*?)\*\*/g, '$1'),
                tr: entry.tr.replace(/\*\*(.*?)\*\*/g, '$1'),
                word: word,
                meaning: dictEntry ? (Array.isArray(dictEntry.m) ? dictEntry.m.join(', ') : dictEntry.m) : '',
                direction: Math.random() > 0.5 ? 'en2tr' : 'tr2en'
            });
        }
    });

    yokdilPool.sort(() => Math.random() - 0.5);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = yokdilPool.length;
    yokdilMode = 'translation';
    enterYokdilMode();
    loadYokdilQuestion();
}

async function await_loadSentencePacks() {
    await loadSentencePacks();
}

function renderTranslationQuestion(container) {
    const q = yokdilPool[yokdilIndex];
    if (!q) { showYokdilResults(); return; }

    const isEN2TR = q.direction === 'en2tr';
    const source = isEN2TR ? q.en : q.tr;
    const correctAnswer = isEN2TR ? q.tr : q.en;

    // Generate 3 wrong translations
    const wrongPool = yokdilPool.filter((_, i) => i !== yokdilIndex);
    wrongPool.sort(() => Math.random() - 0.5);
    const wrongs = wrongPool.slice(0, 3).map(w => isEN2TR ? w.tr : w.en);
    const allOpts = [correctAnswer, ...wrongs].sort(() => Math.random() - 0.5);

    container.innerHTML = `
        <div class="yokdil-prompt">${isEN2TR ? '🔄 İNGİLİZCE → TÜRKÇE ÇEVİRİ' : '🔄 TÜRKÇE → İNGİLİZCE ÇEVİRİ'}</div>
        <div class="yokdil-sentence" style="font-size:1.2rem">${source}</div>
        <div class="yokdil-hint-text">Anahtar kelime: <strong>${q.word}</strong> (${q.meaning})</div>
        <div class="yokdil-options" id="yokdilOpts"></div>
        <div class="yokdil-feedback" id="yokdilFeedback" style="display:none">
            <div class="yokdil-correct-sentence">${isEN2TR ? q.en : q.tr}</div>
            <div class="yokdil-translation" style="color:#22c55e;font-style:normal;font-weight:700">${correctAnswer}</div>
        </div>
    `;

    const optsContainer = document.getElementById('yokdilOpts');
    allOpts.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'yokdil-opt-btn';
        btn.style.fontSize = '0.95rem';
        btn.innerText = opt;
        const isCorrect = opt === correctAnswer;
        btn.onclick = () => handleCompletionAnswer(btn, isCorrect, optsContainer, correctAnswer);
        optsContainer.appendChild(btn);
    });
}

// =============================================
// MOD 7: BAĞLAÇ USTASI (Connector Master)
// =============================================
function startConnectorMode() {
    closeYokdilMenu();

    // Build pool from all connector categories
    yokdilPool = [];
    Object.entries(YokdilConnectors).forEach(([cat, group]) => {
        group.items.forEach(item => {
            if (item.freq >= 3 || Math.random() > 0.4) { // Prioritize frequent ones
                yokdilPool.push({
                    ...item,
                    category: cat,
                    categoryLabel: group.label,
                    categoryTip: group.tip
                });
            }
        });
    });

    yokdilPool.sort(() => Math.random() - 0.5);
    if (yokdilPool.length > 30) yokdilPool = yokdilPool.slice(0, 30);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = yokdilPool.length;
    yokdilMode = 'connector';
    enterYokdilMode();
    loadYokdilQuestion();
}

function renderConnectorQuestion(container) {
    const item = yokdilPool[yokdilIndex];
    if (!item) { showYokdilResults(); return; }

    // Question type alternates: meaning → category → fill blank
    const qType = yokdilIndex % 3;

    let prompt, question, correctAnswer, allOpts;

    if (qType === 0) {
        // Type 1: What does this connector mean?
        prompt = '⚡ BAĞLAÇ USTASI — Anlam';
        question = `<strong>"${item.en}"</strong> bağlacının Türkçe anlamı nedir?`;
        correctAnswer = item.tr;
        const wrongPool = yokdilPool.filter((_, i) => i !== yokdilIndex);
        wrongPool.sort(() => Math.random() - 0.5);
        allOpts = [correctAnswer, ...wrongPool.slice(0, 3).map(w => w.tr)].sort(() => Math.random() - 0.5);
    } else if (qType === 1) {
        // Type 2: Which category?
        prompt = '⚡ BAĞLAÇ USTASI — Kategori';
        question = `<strong>"${item.en}"</strong> (${item.tr}) hangi bağlaç grubuna aittir?`;
        correctAnswer = item.categoryLabel;
        const categories = [...new Set(Object.values(YokdilConnectors).map(g => g.label))];
        allOpts = [correctAnswer, ...categories.filter(c => c !== correctAnswer).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
    } else {
        // Type 3: Fill the blank with correct connector
        prompt = '⚡ BAĞLAÇ USTASI — Kullanım';
        const rule = item.rule || '';
        question = `<div style="font-size:0.9rem;color:#a1a1aa;margin-bottom:8px">${rule}</div>Hangisi bu kurala uygun bağlaçtır?`;
        correctAnswer = item.en;
        const wrongPool = yokdilPool.filter((_, i) => i !== yokdilIndex && yokdilPool[i].category !== item.category);
        wrongPool.sort(() => Math.random() - 0.5);
        allOpts = [correctAnswer, ...wrongPool.slice(0, 3).map(w => w.en)].sort(() => Math.random() - 0.5);
    }

    const freqBar = item.freq ? '🔥'.repeat(Math.min(Math.ceil(item.freq / 10), 5)) : '';

    container.innerHTML = `
        <div class="yokdil-prompt">${prompt}</div>
        <div class="yokdil-sentence">${question}</div>
        ${item.freq ? `<div class="yokdil-hint-text">Sınavda çıkma sıklığı: ${freqBar} (${item.freq}x)</div>` : ''}
        <div class="yokdil-options" id="yokdilOpts"></div>
        <div class="yokdil-feedback" id="yokdilFeedback" style="display:none">
            <div class="yokdil-meaning"><strong>${item.en}</strong> — ${item.tr}</div>
            <div class="yokdil-translation" style="margin-top:8px">${item.rule || ''}</div>
            <div class="yokdil-hint-text" style="margin-top:8px;color:#a855f7">${item.categoryLabel}</div>
        </div>
    `;

    const optsContainer = document.getElementById('yokdilOpts');
    allOpts.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'yokdil-opt-btn';
        btn.innerText = opt;
        const isCorrect = opt === correctAnswer;
        btn.onclick = () => handleCompletionAnswer(btn, isCorrect, optsContainer, correctAnswer);
        optsContainer.appendChild(btn);
    });
}

// =============================================
// MOD 8: PHRASAL VERB QUIZ
// =============================================
function startPhrasalVerbMode() {
    closeYokdilMenu();
    yokdilPool = [...YokdilPhrasalVerbs];
    yokdilPool.sort(() => Math.random() - 0.5);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = yokdilPool.length;
    yokdilMode = 'phrasal';
    enterYokdilMode();
    loadYokdilQuestion();
}

function renderPhrasalQuestion(container) {
    const item = yokdilPool[yokdilIndex];
    if (!item) { showYokdilResults(); return; }

    const qType = yokdilIndex % 2;
    let prompt, question, correctAnswer, allOpts;

    if (qType === 0) {
        // EN → TR
        prompt = '💬 PHRASAL VERB — Anlamı?';
        question = `<div style="font-size:1.4rem;font-weight:800;color:#e879f9">${item.en}</div>
                    <div style="margin-top:12px;font-size:0.95rem;color:#71717a;font-style:italic">"${item.ex}"</div>`;
        correctAnswer = item.tr;
        const wrongs = yokdilPool.filter((_, i) => i !== yokdilIndex).sort(() => Math.random() - 0.5).slice(0, 3).map(w => w.tr);
        allOpts = [correctAnswer, ...wrongs].sort(() => Math.random() - 0.5);
    } else {
        // TR → EN
        prompt = '💬 PHRASAL VERB — İngilizcesi?';
        question = `<div style="font-size:1.3rem;font-weight:700;color:#fbbf24">${item.tr}</div>`;
        correctAnswer = item.en;
        const wrongs = yokdilPool.filter((_, i) => i !== yokdilIndex).sort(() => Math.random() - 0.5).slice(0, 3).map(w => w.en);
        allOpts = [correctAnswer, ...wrongs].sort(() => Math.random() - 0.5);
    }

    container.innerHTML = `
        <div class="yokdil-prompt">${prompt}</div>
        <div class="yokdil-sentence">${question}</div>
        <div class="yokdil-options" id="yokdilOpts"></div>
        <div class="yokdil-feedback" id="yokdilFeedback" style="display:none">
            <div class="yokdil-meaning"><strong>${item.en}</strong> = ${item.tr}</div>
            <div class="yokdil-correct-sentence">${item.ex}</div>
            ${item.tip ? `<div class="yokdil-hint-text" style="color:#fbbf24;margin-top:8px">💡 ${item.tip}</div>` : ''}
        </div>
    `;

    const optsContainer = document.getElementById('yokdilOpts');
    allOpts.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'yokdil-opt-btn';
        btn.innerText = opt;
        const isCorrect = opt === correctAnswer;
        btn.onclick = () => handleCompletionAnswer(btn, isCorrect, optsContainer, correctAnswer);
        optsContainer.appendChild(btn);
    });
}

// =============================================
// STRATEGY TIP DISPLAY (shows after answers)
// =============================================
function getRandomTip(category) {
    if (!window.YokdilStrategies) return '';
    const tips = category
        ? YokdilStrategies.filter(t => t.category === category || t.category === 'genel')
        : YokdilStrategies;
    if (tips.length === 0) return '';
    return tips[Math.floor(Math.random() * tips.length)].tip;
}

// =============================================
// MOD 9: ÇIKMIŞ SORULAR (Real Exam Questions)
// =============================================
function startExamBankMode() {
    closeYokdilMenu();
    if (!window.YokdilExamBank || YokdilExamBank.length === 0) {
        alert('Sınav soruları yüklenemedi!');
        return;
    }
    yokdilPool = [...YokdilExamBank];
    yokdilPool.sort(() => Math.random() - 0.5);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = yokdilPool.length;
    yokdilMode = 'exambank';
    enterYokdilMode();
    loadYokdilQuestion();
}

function renderExamBankQuestion(container) {
    const q = yokdilPool[yokdilIndex];
    if (!q) { showExamBankResults(); return; }

    const typeLabels = {
        vocabulary: '📝 Kelime', tense: '⏰ Zaman', preposition: '📌 Edat',
        connector: '⚡ Bağlaç', correlative: '🔄 İkili', cloze: '📄 Cloze',
        completion: '✍️ Tamamlama', phrasal_verb: '💬 Phrasal'
    };
    const typeLabel = typeLabels[q.type] || q.type;

    container.innerHTML = `
        <div class="yokdil-prompt">📋 ÇIKMIŞ SORU — ${q.exam} #${q.no}</div>
        <div style="display:flex;gap:8px;margin-bottom:8px;justify-content:center;flex-wrap:wrap">
            <span style="background:#1e1e24;border:1px solid #333;padding:4px 10px;border-radius:12px;font-size:0.75rem;color:#a855f7">${typeLabel}</span>
            <span style="background:#1e1e24;border:1px solid #333;padding:4px 10px;border-radius:12px;font-size:0.75rem;color:#fbbf24">${q.cat || q.type}</span>
        </div>
        ${q.whatAsked ? `<div style="color:#38bdf8;font-size:0.85rem;margin-bottom:12px;background:#0c1929;border:1px solid #1e3a5f;padding:8px 12px;border-radius:8px">${q.whatAsked}</div>` : ''}
        <div class="yokdil-sentence" style="font-size:1rem;line-height:1.7">${q.stem.replace(/----/g, '<span style="color:#e879f9;font-weight:800">______</span>')}</div>
        <div class="yokdil-options" id="yokdilOpts"></div>
        <div class="yokdil-feedback" id="yokdilFeedback" style="display:none"></div>
    `;

    const optsContainer = document.getElementById('yokdilOpts');
    q.opts.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'yokdil-opt-btn';
        btn.style.fontSize = '0.9rem';
        btn.style.textAlign = 'left';
        btn.style.padding = '14px 16px';
        btn.innerHTML = `<span style="color:#a855f7;font-weight:700;margin-right:8px">${String.fromCharCode(65 + i)})</span> ${opt}`;
        const isCorrect = i === q.correct;
        btn.onclick = () => handleExamAnswer(btn, isCorrect, optsContainer, q);
        optsContainer.appendChild(btn);
    });
}

function handleExamAnswer(btn, isCorrect, container, q) {
    const allBtns = container.querySelectorAll('.yokdil-opt-btn');
    allBtns.forEach(b => { b.style.pointerEvents = 'none'; });

    if (isCorrect) {
        btn.classList.add('correct');
        yokdilCorrect++;
        if (window.WeaknessTracker) WeaknessTracker.markCorrect(q.exam, q.no);
    } else {
        btn.classList.add('wrong');
        allBtns[q.correct].classList.add('correct');
        if (window.WeaknessTracker) WeaknessTracker.addWrong(q);
    }

    setTimeout(() => {
        const fb = document.getElementById('yokdilFeedback');
        if (fb) {
            // Build enriched feedback HTML
            let feedbackHTML = '';

            // Result indicator
            feedbackHTML += `<div style="font-size:1.2rem;font-weight:800;margin-bottom:12px;color:${isCorrect ? '#22c55e' : '#f87171'}">${isCorrect ? '✅ DOĞRU!' : '❌ YANLIŞ — Doğru cevap: ' + String.fromCharCode(65 + q.correct) + ') ' + q.opts[q.correct]}</div>`;

            // Polarite analizi
            if (q.polarity) {
                feedbackHTML += `<div style="background:#1a1a2e;border:1px solid #312e81;border-radius:8px;padding:10px 12px;margin-bottom:10px">
                    <div style="color:#818cf8;font-weight:700;font-size:0.8rem;margin-bottom:4px">⚖️ POLARİTE ANALİZİ</div>
                    <div style="color:#c4b5fd;font-size:0.9rem;white-space:pre-line">${q.polarity}</div>
                </div>`;
            }

            // Nasıl çözülür
            if (q.howToSolve) {
                feedbackHTML += `<div style="background:#1a2e1a;border:1px solid #166534;border-radius:8px;padding:10px 12px;margin-bottom:10px">
                    <div style="color:#4ade80;font-weight:700;font-size:0.8rem;margin-bottom:4px">🧮 NASIL ÇÖZÜLİR?</div>
                    <div style="color:#86efac;font-size:0.85rem;white-space:pre-line;line-height:1.6">${q.howToSolve}</div>
                </div>`;
            }

            // Açıklama
            if (q.explain) {
                feedbackHTML += `<div style="color:#e2e8f0;font-size:1rem;margin-bottom:10px;padding:8px 0">${q.explain}</div>`;
            }

            // Taktik
            if (q.tactic) {
                feedbackHTML += `<div style="color:#fbbf24;margin-bottom:12px;border:1px solid #92400e;padding:10px 12px;border-radius:8px;background:#1a1500">
                    <div style="font-weight:700;font-size:0.8rem;margin-bottom:4px">🎯 TAKTİK</div>
                    <div style="font-size:0.9rem">${q.tactic}</div>
                </div>`;
            }

            // Manual next button (NO AUTO-ADVANCE!)
            feedbackHTML += `<button class="yokdil-opt-btn" style="margin-top:8px;background:linear-gradient(135deg,#6d28d9,#a855f7);color:white;font-weight:700;padding:14px;font-size:1rem;text-align:center" onclick="yokdilIndex++;loadYokdilQuestion()">Sonraki Soru →</button>`;

            fb.innerHTML = feedbackHTML;
            fb.style.display = 'block';
            fb.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 600);
}

function showExamBankResults() {
    const container = document.getElementById('yokdilContent');
    const pct = Math.round((yokdilCorrect / yokdilTotal) * 100);
    const weakAreas = window.WeaknessTracker ? WeaknessTracker.getWeakAreas() : {};

    let weakHTML = '';
    if (Object.keys(weakAreas).length > 0) {
        weakHTML = '<div style="margin-top:16px;text-align:left"><div style="color:#f87171;font-weight:700;margin-bottom:8px">⚠️ Zayıf Alanların:</div>';
        Object.entries(weakAreas).forEach(([type, data]) => {
            const typeNames = { vocabulary: 'Kelime', tense: 'Zaman', preposition: 'Edat', connector: 'Bağlaç', correlative: 'İkili Bağlaç', cloze: 'Cloze', completion: 'Tamamlama' };
            weakHTML += `<div style="color:#fbbf24;font-size:0.9rem;margin:4px 0">• ${typeNames[type] || type}: ${data.count} yanlış (toplam ${data.total}x)</div>`;
        });
        weakHTML += '</div>';
    }

    container.innerHTML = `
        <div class="yokdil-result">
            <div class="yokdil-result-title">📋 Çıkmış Soru Sonuçları</div>
            <div class="yokdil-result-score">${yokdilCorrect} / ${yokdilTotal}</div>
            <div style="font-size:2rem;margin:8px 0">${pct >= 90 ? '🏆' : pct >= 70 ? '📈' : pct >= 50 ? '📊' : '📚'}</div>
            <div class="yokdil-result-msg">${pct >= 90 ? 'Full çekme yolundasın!' : pct >= 70 ? 'İyi gidiyorsun, zayıf alanlarına odaklan!' : 'Tekrar çalışman gereken konular var.'}</div>
            ${weakHTML}
            <button class="yokdil-opt-btn" onclick="startExamBankMode()" style="margin-top:16px">🔄 Tekrar Çöz</button>
            <button class="yokdil-opt-btn" onclick="exitYokdilMode()" style="margin-top:8px">← Ana Menü</button>
        </div>
    `;
}

// =============================================
// MOD 10: EŞ ANLAM KÜMELERİ (Synonym Cluster)
// =============================================
function startSynonymMode() {
    closeYokdilMenu();
    if (!window.YokdilSynonymClusters) return;
    yokdilPool = [...YokdilSynonymClusters];
    yokdilPool.sort(() => Math.random() - 0.5);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = yokdilPool.length;
    yokdilMode = 'synonym';
    enterYokdilMode();
    loadYokdilQuestion();
}

function renderSynonymQuestion(container) {
    const cluster = yokdilPool[yokdilIndex];
    if (!cluster) { showYokdilResults(); return; }

    // Pick a random word from this cluster
    const targetWord = cluster.words[Math.floor(Math.random() * cluster.words.length)];
    const correctCluster = cluster.name;

    // Get 3 wrong clusters
    const wrongClusters = YokdilSynonymClusters
        .filter(c => c.name !== correctCluster)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

    const allOpts = [correctCluster, ...wrongClusters.map(c => c.name)].sort(() => Math.random() - 0.5);

    container.innerHTML = `
        <div class="yokdil-prompt">🧩 EŞ ANLAM KÜMESİ</div>
        <div class="yokdil-sentence">
            <div style="font-size:1.5rem;font-weight:800;color:#e879f9;margin-bottom:8px">"${targetWord}"</div>
            <div style="font-size:0.95rem;color:#a1a1aa">Bu kelime hangi eş anlam kümesine ait?</div>
        </div>
        <div class="yokdil-options" id="yokdilOpts"></div>
        <div class="yokdil-feedback" id="yokdilFeedback" style="display:none">
            <div class="yokdil-meaning"><strong>${cluster.name}</strong></div>
            <div style="color:#22c55e;margin:8px 0">Küme üyeleri: ${cluster.words.join(' • ')}</div>
            <div class="yokdil-hint-text">${cluster.tip}</div>
            <div style="color:#71717a;font-size:0.85rem;margin-top:6px">📍 ${cluster.context}</div>
        </div>
    `;

    const optsContainer = document.getElementById('yokdilOpts');
    allOpts.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'yokdil-opt-btn';
        btn.innerText = opt;
        const isCorrect = opt === correctCluster;
        btn.onclick = () => handleCompletionAnswer(btn, isCorrect, optsContainer, correctCluster);
        optsContainer.appendChild(btn);
    });
}

// =============================================
// MOD 11: POLARİTE (+/-) HIZLI QUIZ
// =============================================
function startPolarityMode() {
    closeYokdilMenu();
    if (!window.YokdilPolarityWords) return;
    yokdilPool = [...YokdilPolarityWords];
    yokdilPool.sort(() => Math.random() - 0.5);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = yokdilPool.length;
    yokdilMode = 'polarity';
    enterYokdilMode();
    loadYokdilQuestion();
}

function renderPolarityQuestion(container) {
    const item = yokdilPool[yokdilIndex];
    if (!item) { showYokdilResults(); return; }

    const correctAnswer = item.pol === '+' ? '➕ POZİTİF' : '➖ NEGATİF';

    container.innerHTML = `
        <div class="yokdil-prompt">⚡ POLARİTE QUIZ — Hızlı Karar!</div>
        <div class="yokdil-sentence">
            <div style="font-size:2rem;font-weight:900;color:#fbbf24;margin:16px 0">${item.w}</div>
            <div style="font-size:1rem;color:#a1a1aa">Bu kelime olumlu mu olumsuz mu?</div>
        </div>
        <div class="yokdil-options" id="yokdilOpts" style="display:flex;gap:12px;justify-content:center"></div>
        <div class="yokdil-feedback" id="yokdilFeedback" style="display:none">
            <div class="yokdil-meaning"><span style="font-size:1.5rem">${item.pol === '+' ? '✅' : '❌'}</span> <strong>${item.w}</strong> = ${correctAnswer}</div>
            <div class="yokdil-hint-text" style="margin-top:8px">${item.tip}</div>
        </div>
    `;

    const optsContainer = document.getElementById('yokdilOpts');
    ['➕ POZİTİF', '➖ NEGATİF'].forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'yokdil-opt-btn';
        btn.style.flex = '1';
        btn.style.fontSize = '1.2rem';
        btn.style.padding = '20px';
        btn.style.fontWeight = '800';
        btn.innerText = opt;
        const isCorrect = opt === correctAnswer;
        btn.onclick = () => handleCompletionAnswer(btn, isCorrect, optsContainer, correctAnswer);
        optsContainer.appendChild(btn);
    });
}

// =============================================
// MOD 12: COLLOCATION QUIZ
// =============================================
function startCollocationMode() {
    closeYokdilMenu();
    const words = [...YokdilWords].filter(w => w.col);
    words.sort(() => Math.random() - 0.5);
    yokdilPool = words.slice(0, 30);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = yokdilPool.length;
    yokdilMode = 'collocation';
    enterYokdilMode();
    loadYokdilQuestion();
}

function renderCollocationQuestion(container) {
    const item = yokdilPool[yokdilIndex];
    if (!item) { showYokdilResults(); return; }

    // Parse first collocation from item.col
    const colParts = item.col.split('/').map(c => c.trim());
    const correctCol = colParts[0]; // First collocation is the primary one

    // Generate wrong options from other words
    const others = YokdilWords.filter(w => w.w !== item.w && w.col);
    const wrongCols = [];
    const shuffled = [...others].sort(() => Math.random() - 0.5);
    for (let i = 0; i < Math.min(3, shuffled.length); i++) {
        const wrongCol = shuffled[i].col.split('/')[0].trim();
        if (wrongCol !== correctCol && !wrongCols.includes(wrongCol)) {
            wrongCols.push(wrongCol);
        }
    }
    // Ensure we have 3 wrong options
    while (wrongCols.length < 3) {
        wrongCols.push(shuffled[wrongCols.length + 3]?.col?.split('/')[0]?.trim() || 'make progress');
    }

    const opts = [correctCol, ...wrongCols].sort(() => Math.random() - 0.5);

    container.innerHTML = `
        <div class="yokdil-prompt">🔗 COLLOCATION QUIZ — Doğru Eşleşme</div>
        <div class="yokdil-sentence">
            <div style="font-size:1.8rem;font-weight:900;color:#a855f7;margin:16px 0">${item.w}</div>
            <div style="font-size:0.95rem;color:#a1a1aa">${item.m}</div>
            <div style="margin-top:12px;font-size:1rem;color:#fbbf24">Hangi collocation bu kelimeye ait?</div>
        </div>
        <div class="yokdil-options" id="yokdilOpts"></div>
        <div class="yokdil-feedback" id="yokdilFeedback" style="display:none">
            <div class="yokdil-meaning">✅ <strong>${item.w}</strong></div>
            <div class="yokdil-hint-text" style="margin-top:8px">
                <div style="color:#22c55e;font-weight:700">Tüm Collocations:</div>
                <div style="margin-top:4px">${item.col}</div>
                ${item.syn ? '<div style="margin-top:8px;color:#a78bfa"><strong>Eş anlamları:</strong> ' + item.syn + '</div>' : ''}
                ${item.tip ? '<div style="margin-top:8px;color:#fbbf24">💡 ' + item.tip + '</div>' : ''}
            </div>
        </div>
    `;

    const optsContainer = document.getElementById('yokdilOpts');
    opts.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'yokdil-opt-btn';
        btn.style.fontSize = '0.95rem';
        btn.innerText = opt;
        const isCorrect = opt === correctCol;
        btn.onclick = () => handleCompletionAnswer(btn, isCorrect, optsContainer, correctCol);
        optsContainer.appendChild(btn);
    });
}

// =============================================
// MOD 12: ZAYIF NOKTALARIM (Weakness Review)
// =============================================
function openWeaknessScreen() {
    closeYokdilMenu();
    if (!window.WeaknessTracker) { alert('Tracker yüklenemedi!'); return; }

    const stats = WeaknessTracker.getStats();
    const unmastered = WeaknessTracker.getUnmastered();
    const weakAreas = WeaknessTracker.getWeakAreas();

    // Enter game view
    yokdilMode = 'weakness';
    enterYokdilMode();

    const container = document.getElementById('yokdilContent');
    if (!container) return;

    // Update header
    const counter = document.getElementById('yokdilCounter');
    const score = document.getElementById('yokdilScore');
    if (counter) counter.textContent = `${stats.total} kayıt`;
    if (score) score.textContent = `✅ ${stats.mastered} öğrenildi`;

    // Build the review screen
    let html = '';

    // Stats summary
    html += `<div style="text-align:center;margin-bottom:20px">
        <div style="font-size:1.3rem;font-weight:800;color:#f87171;margin-bottom:8px">📊 Zayıf Noktalarım</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:16px">
            <div style="background:#1e1e24;border:1px solid #333;padding:12px 20px;border-radius:12px;text-align:center">
                <div style="font-size:1.5rem;font-weight:900;color:#f87171">${stats.unmastered}</div>
                <div style="font-size:0.75rem;color:#a1a1aa">Tekrar Gerekli</div>
            </div>
            <div style="background:#1e1e24;border:1px solid #333;padding:12px 20px;border-radius:12px;text-align:center">
                <div style="font-size:1.5rem;font-weight:900;color:#22c55e">${stats.mastered}</div>
                <div style="font-size:0.75rem;color:#a1a1aa">Öğrenildi</div>
            </div>
            <div style="background:#1e1e24;border:1px solid #333;padding:12px 20px;border-radius:12px;text-align:center">
                <div style="font-size:1.5rem;font-weight:900;color:#a855f7">${stats.total}</div>
                <div style="font-size:0.75rem;color:#a1a1aa">Toplam Kayıt</div>
            </div>
        </div>
    </div>`;

    if (stats.total === 0) {
        html += `<div style="text-align:center;padding:40px 20px;color:#71717a">
            <div style="font-size:3rem;margin-bottom:12px">🎉</div>
            <div style="font-size:1.1rem;font-weight:600;color:#e4e4e7;margin-bottom:8px">Henüz yanlış cevap yok!</div>
            <div style="font-size:0.9rem">Çıkmış sorularda yanlış yaptığın sorular burada toplanacak.</div>
            <button class="yokdil-opt-btn" onclick="exitYokdilMode()" style="margin-top:20px;text-align:center">← Menüye Dön</button>
        </div>`;
    } else {
        // Category breakdown
        if (Object.keys(weakAreas).length > 0) {
            html += `<div style="margin-bottom:16px">
                <div style="color:#fbbf24;font-weight:700;font-size:0.85rem;margin-bottom:8px">⚠️ Kategori Analizi</div>`;
            const typeNames = { vocabulary: '📝 Kelime', tense: '⏰ Zaman', preposition: '📌 Edat', connector: '⚡ Bağlaç', correlative: '🔄 İkili', cloze: '📄 Cloze', completion: '✍️ Tamamlama', phrasal_verb: '💬 Phrasal' };
            Object.entries(weakAreas).sort((a, b) => b[1].total - a[1].total).forEach(([type, data]) => {
                const pct = Math.min(100, data.total * 10);
                html += `<div style="margin-bottom:8px">
                    <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:3px">
                        <span style="color:#e4e4e7">${typeNames[type] || type}</span>
                        <span style="color:#f87171;font-weight:700">${data.count} yanlış (${data.total}x)</span>
                    </div>
                    <div style="background:#27272a;border-radius:6px;height:6px;overflow:hidden">
                        <div style="background:linear-gradient(90deg,#f87171,#dc2626);width:${pct}%;height:100%;border-radius:6px"></div>
                    </div>
                </div>`;
            });
            html += `</div>`;
        }

        // Re-practice button
        if (unmastered.length > 0) {
            html += `<button class="yokdil-opt-btn" onclick="startWeaknessPractice()" style="margin-bottom:16px;text-align:center;background:linear-gradient(135deg,#dc2626,#f87171);color:white;font-weight:700;padding:16px;font-size:1rem">
                🔄 Yanlışlarımı Tekrar Çöz (${unmastered.length} soru)
            </button>`;
        }

        // Individual wrong questions list
        html += `<div style="color:#a1a1aa;font-size:0.75rem;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">📋 Yanlış Yapılan Sorular</div>`;
        unmastered.forEach((item, i) => {
            html += `<div style="background:#1e1e24;border:1px solid ${item.wrongCount >= 3 ? '#dc2626' : '#333'};border-radius:12px;padding:12px 16px;margin-bottom:8px">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                    <span style="color:#a855f7;font-weight:700;font-size:0.8rem">${item.exam} #${item.no}</span>
                    <span style="color:${item.wrongCount >= 3 ? '#f87171' : '#fbbf24'};font-size:0.75rem;font-weight:600">${item.wrongCount}x yanlış</span>
                </div>
                <div style="color:#d4d4d8;font-size:0.85rem;line-height:1.4">${item.stem}...</div>
                <div style="display:flex;gap:6px;margin-top:6px">
                    <span style="background:#27272a;padding:2px 8px;border-radius:8px;font-size:0.7rem;color:#71717a">${typeNames[item.type] || item.type}</span>
                    <span style="background:#27272a;padding:2px 8px;border-radius:8px;font-size:0.7rem;color:#71717a">${item.cat || ''}</span>
                </div>
            </div>`;
        });

        // Mastered ones (collapsed)
        const mastered = WeaknessTracker.getAll().filter(d => d.mastered);
        if (mastered.length > 0) {
            html += `<div style="color:#22c55e;font-size:0.75rem;text-transform:uppercase;letter-spacing:1px;margin:16px 0 8px">✅ Öğrenilmiş (${mastered.length})</div>`;
            mastered.forEach(item => {
                html += `<div style="background:#0a1a0a;border:1px solid #166534;border-radius:10px;padding:8px 14px;margin-bottom:6px;opacity:0.7">
                    <span style="color:#4ade80;font-size:0.8rem;font-weight:600">${item.exam} #${item.no}</span>
                    <span style="color:#71717a;font-size:0.75rem;margin-left:8px">${item.stem}...</span>
                </div>`;
            });
        }

        // Clear data button
        html += `<button class="yokdil-opt-btn" onclick="if(confirm('Tüm yanlış kayıtlarını silmek istediğine emin misin?')){localStorage.removeItem('yokdil_weaknesses');openWeaknessScreen()}" style="margin-top:16px;text-align:center;color:#71717a;font-size:0.85rem;border-color:#333">🗑️ Tüm Kayıtları Temizle</button>`;
    }

    container.innerHTML = html;
}

function startWeaknessPractice() {
    if (!window.WeaknessTracker || !window.YokdilExamBank) return;

    const unmastered = WeaknessTracker.getUnmastered();
    if (unmastered.length === 0) { alert('Tekrar edilecek soru yok!'); return; }

    // Find matching questions from exam bank
    const practiceQuestions = [];
    unmastered.forEach(weak => {
        const match = YokdilExamBank.find(q => q.exam === weak.exam && q.no === weak.no);
        if (match) practiceQuestions.push(match);
    });

    if (practiceQuestions.length === 0) { alert('Eşleşen soru bulunamadı!'); return; }

    yokdilPool = practiceQuestions.sort(() => Math.random() - 0.5);
    yokdilIndex = 0;
    yokdilCorrect = 0;
    yokdilTotal = practiceQuestions.length;
    yokdilMode = 'exambank';

    // Update header
    const counter = document.getElementById('yokdilCounter');
    const score = document.getElementById('yokdilScore');
    if (counter) counter.textContent = `1 / ${yokdilTotal}`;
    if (score) score.textContent = '✅ 0';

    loadYokdilQuestion();
}

// =============================================
// GLOBALS
// =============================================
window.openYokdilMenu = openYokdilMenu;
window.closeYokdilMenu = closeYokdilMenu;
window.startContextMode = startContextMode;
window.startReverseMode = startReverseMode;
window.startWordFamilyMode = startWordFamilyMode;
window.startClozeMode = startClozeMode;
window.startCompletionMode = startCompletionMode;
window.startTranslationMode = startTranslationMode;
window.startConnectorMode = startConnectorMode;
window.startPhrasalVerbMode = startPhrasalVerbMode;
window.startExamBankMode = startExamBankMode;
window.startSynonymMode = startSynonymMode;
window.startPolarityMode = startPolarityMode;
window.startCollocationMode = startCollocationMode;
window.openWeaknessScreen = openWeaknessScreen;
window.startWeaknessPractice = startWeaknessPractice;
window.exitYokdilMode = exitYokdilMode;
