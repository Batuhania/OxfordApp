// === YDS MODU — ANA MOTOR ===
// YÖKDİL'den bağımsız, tamamen ayrı YDS sınav hazırlık modülü
// 12 mod: Kelime, Gramer, Cloze, Cümle Tamamlama, Çeviri, Okuma,
//         Diyalog, Rephrasing, Paragraf Tamamlama, İlgisiz Cümle,
//         Deneme Sınavı, Zayıf Noktalarım

const YDS = {
    currentMode: null,
    currentQuestion: null,
    questionIndex: 0,
    questionPool: [],
    score: { correct: 0, wrong: 0, total: 0 },
    examTimer: null,
    examTimeLeft: 0,
    examAnswers: {},
    isExamMode: false,

    // === SORU TİPLERİ TANIMLARI ===
    TYPES: {
        vocabulary: { label: "📝 Kelime Bilgisi", range: "Q1-6", icon: "📝", color: "#6366f1", desc: "Cümlede boşluğa uygun kelime/ifadeyi bul" },
        tense: { label: "⏰ Zaman Uyumu", range: "Q7-8", icon: "⏰", color: "#8b5cf6", desc: "İki fiil arasındaki zaman ilişkisi" },
        preposition: { label: "📌 Edatlar", range: "Q9-11", icon: "📌", color: "#a78bfa", desc: "Doğru edat çiftini bul" },
        connector: { label: "🔗 Bağlaçlar", range: "Q12-16", icon: "🔗", color: "#7c3aed", desc: "Mantıksal ilişkiyi kuran bağlacı bul" },
        cloze: { label: "📄 Cloze Test", range: "Q17-26", icon: "📄", color: "#2563eb", desc: "Paragraftaki boşlukları doldur" },
        completion: { label: "✏️ Cümle Tamamlama", range: "Q27-36", icon: "✏️", color: "#0891b2", desc: "Cümleyi mantıklı şekilde tamamla" },
        translation: { label: "🌐 Çeviri", range: "Q37-42", icon: "🌐", color: "#059669", desc: "İngilizce↔Türkçe doğru çeviriyi bul" },
        reading: { label: "📖 Okuma Anlama", range: "Q43-62", icon: "📖", color: "#d97706", desc: "Pasajı oku, soruları cevapla" },
        dialogue: { label: "🗣️ Diyalog", range: "Q63-67", icon: "🗣️", color: "#dc2626", desc: "Diyalogtaki boşluğu tamamla" },
        rephrasing: { label: "🔄 Yeniden İfade", range: "Q68-71", icon: "🔄", color: "#e11d48", desc: "Cümlenin anlamca en yakın halini bul" },
        paragraph_completion: { label: "📋 Paragraf Tamamlama", range: "Q72-75", icon: "📋", color: "#be185d", desc: "Paragraftaki boşluğa uygun cümleyi seç" },
        irrelevant: { label: "❌ İlgisiz Cümle", range: "Q76-80", icon: "❌", color: "#9333ea", desc: "Anlam bütünlüğünü bozan cümleyi bul" }
    },

    // === ANA MENÜ ===
    openMenu() {
        const overlay = document.getElementById('ydsOverlay');
        overlay.innerHTML = this.renderMainMenu();
        overlay.classList.add('open');
    },

    closeMenu() {
        document.getElementById('ydsOverlay').classList.remove('open');
        if (this.examTimer) { clearInterval(this.examTimer); this.examTimer = null; }
    },

    renderMainMenu() {
        const stats = this.getStats();
        return `
        <div class="yds-container">
            <div class="yds-header">
                <button class="yds-back-btn" onclick="YDS.closeMenu()">✕</button>
                <h1 class="yds-title">🎓 YDS Hazırlık</h1>
                <div class="yds-subtitle">27 Sınav · ${this.getAllQuestions().length} Gerçek Soru · 12 Mod</div>
            </div>

            <div class="yds-stats-bar">
                <div class="yds-stat"><span class="yds-stat-num">${stats.totalAnswered}</span><span class="yds-stat-label">Çözülen</span></div>
                <div class="yds-stat"><span class="yds-stat-num">${stats.accuracy}%</span><span class="yds-stat-label">Başarı</span></div>
                <div class="yds-stat"><span class="yds-stat-num">${stats.examsTaken}</span><span class="yds-stat-label">Deneme</span></div>
                <div class="yds-stat"><span class="yds-stat-num">${stats.estimatedScore}</span><span class="yds-stat-label">Tahmini</span></div>
            </div>

            <div class="yds-section-title">🏋️ Soru Tipi Antrenmanları</div>
            <div class="yds-modes-grid">
                ${Object.entries(this.TYPES).map(([key, t]) => `
                    <button class="yds-mode-card" style="--mode-color:${t.color}" onclick="YDS.startMode('${key}')">
                        <div class="yds-mode-icon">${t.icon}</div>
                        <div class="yds-mode-label">${t.label}</div>
                        <div class="yds-mode-range">${t.range}</div>
                        <div class="yds-mode-progress">${this.getModeProgress(key)}%</div>
                    </button>
                `).join('')}
            </div>

            <div class="yds-section-title">🏆 Sınav Modları</div>
            <div class="yds-exam-modes">
                <button class="yds-exam-btn yds-exam-full" onclick="YDS.startExam('full')">
                    <div class="yds-exam-icon">📋</div>
                    <div><div class="yds-exam-label">Tam Deneme Sınavı</div>
                    <div class="yds-exam-desc">80 Soru · 150 Dakika · Gerçek YDS Formatı</div></div>
                </button>
                <button class="yds-exam-btn yds-exam-mini" onclick="YDS.startExam('mini')">
                    <div class="yds-exam-icon">⚡</div>
                    <div><div class="yds-exam-label">Mini Deneme</div>
                    <div class="yds-exam-desc">20 Soru · 40 Dakika · Hızlı Pratik</div></div>
                </button>
                <button class="yds-exam-btn yds-exam-weak" onclick="YDS.startWeaknessMode()">
                    <div class="yds-exam-icon">🎯</div>
                    <div><div class="yds-exam-label">Zayıf Noktalarım</div>
                    <div class="yds-exam-desc">En çok hata yaptığın konulara odaklan</div></div>
                </button>
            </div>

            <div class="yds-section-title">📊 Sınav Geçmişi</div>
            <div class="yds-history">${this.renderHistory()}</div>
        </div>`;
    },

    // === MOD BAŞLATMA ===
    startMode(type) {
        this.currentMode = type;
        this.questionIndex = 0;
        this.score = { correct: 0, wrong: 0, total: 0 };
        this.isExamMode = false;
        this.categoryStats = {};
        this.questionPool = this.getQuestionsForMode(type);

        if (this.questionPool.length === 0) {
            this.showToast('Bu mod için henüz soru yok!');
            return;
        }

        this.shuffleArray(this.questionPool);
        this.showModeIntro(type);
    },

    // === MOD TANITIM EKRANI ===
    showModeIntro(type) {
        const t = this.TYPES[type];
        if (!t) { this.showQuestion(); return; }

        const strategies = {
            vocabulary: '🎯 Boşluktan ÖNCE ve SONRA olan kelimeleri oku. Collocation (kelime eşleşmeleri) çok önemli. Benzer anlamlı kelimelerde bağlam farkına bak.',
            tense: '🎯 Zaman zarflarına dikkat: "so far" = Present Perfect, "yesterday" = Past Simple. İki boşluklu sorularda fiiller arası mantıksal ilişkiyi kur.',
            preposition: '🎯 Edat kalıpları ezber gerektirir: "at + rate", "by + percentage", "along + river". Her edat çifti için iki cümleye de uyum kontrol et.',
            connector: '🎯 Polarite yöntemi: Cümlenin (+) mi (-) mi olduğunu belirle. (+)/(+) = so/therefore, (+)/(-) = but/yet/although, NEDEN/SONUÇ = since/because.',
            cloze: '🎯 Önce PARAGRAFIN TAMAMINI oku. Boşlukları teker teker değil, bağlam içinde çöz. Geçiş ifadeleri (However, Moreover) büyük ipucu.',
            completion: '🎯 Bağlaç analizi yap: Although +(+)→(-), Since +(sebep)→(sonuç). Virgülden sonra gelen kısım anlamı tamamlamalı.',
            translation: '🎯 ÖZNEYI ve ANA FİİLİ bul. İngilizce cümle yapısını Türkçe karşılığıyla eşleştir. Kelime kelime değil, ANLAM çevirisi yap.',
            reading: '🎯 ÖNCE soruları oku, SONRA metni. Her sorunun cevabı metinde yazıyor. Inference (çıkarım) sorularında satır arası oku.',
            dialogue: '🎯 Boşluktan SONRAKİ repliği önce oku. Cevap o repliği tetikleyen soru/yorum olmalı. Konu tutarlılığı şart!',
            rephrasing: '🎯 Anlam AYNI kalmalı, yapı değişir. Formüller: No matter = However, Despite = Although, It is believed = X is believed to have.',
            paragraph_completion: '🎯 Önceki ve sonraki cümleyle KÖPRÜ kur. Referans zamirleri (this, such, these) ipucu. Bağlaç uyumunu kontrol et.',
            irrelevant: '🎯 Ana konuyu belirle, her cümlenin konuyla bağını kontrol et. KONU veya ZAMAN değişen cümle = ilgisiz.'
        };

        const overlay = document.getElementById('ydsOverlay');
        overlay.innerHTML = `
        <div class="yds-container" style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:90vh;gap:20px">
            <div style="font-size:3.5rem">${t.icon}</div>
            <h2 style="color:#fff;font-size:1.5rem;text-align:center;margin:0">${t.label}</h2>
            <div style="color:#888;font-size:.85rem;text-align:center">${t.desc}</div>
            <div style="color:#aaa;font-size:.85rem;text-align:center;margin-top:4px">${t.range} · ${this.questionPool.length} Soru</div>
            <div style="background:rgba(251,191,36,.08);border:1px solid rgba(251,191,36,.2);border-radius:14px;padding:16px 20px;font-size:.82rem;color:#fbbf24;line-height:1.6;max-width:400px;text-align:left">
                ${strategies[type] || '🎯 Dikkatlice oku ve en iyi şıkkı seç.'}
            </div>
            <button onclick="YDS.showQuestion()" style="margin-top:12px;padding:16px 48px;background:linear-gradient(135deg,${t.color},${t.color}dd);color:#fff;border:none;border-radius:14px;font-size:1.1rem;font-weight:700;cursor:pointer;transition:.2s">
                🚀 Başla!
            </button>
            <button onclick="YDS.openMenu()" style="padding:10px 24px;background:none;border:1px solid rgba(255,255,255,.15);color:#888;border-radius:10px;font-size:.85rem;cursor:pointer">
                ← Geri Dön
            </button>
        </div>`;
    },

    // === SORU GÖSTERİMİ ===
    showQuestion() {
        if (this.questionIndex >= this.questionPool.length) {
            this.showResults();
            return;
        }

        const q = this.questionPool[this.questionIndex];
        this.currentQuestion = q;
        const typeInfo = this.TYPES[q.type] || this.TYPES[this.currentMode] || { label: "Soru", color: "#6366f1" };
        const progress = Math.round((this.questionIndex / this.questionPool.length) * 100);

        // Sınav rozeti
        const examBadge = q.exam ? `<div style="font-size:.7rem;color:#666;text-align:right;margin-bottom:8px">📝 ${q.exam}${q.qnum ? ' #' + q.qnum : ''}</div>` : '';

        // Timer (sınav modunda)
        const timerHtml = this.isExamMode ? `<div class="yds-timer" style="text-align:center;font-size:.85rem;color:#f59e0b;font-weight:700;margin-bottom:8px">⏱️ ${Math.floor(this.examTimeLeft/60)}:${(this.examTimeLeft%60).toString().padStart(2,'0')}</div>` : '';

        const overlay = document.getElementById('ydsOverlay');
        overlay.innerHTML = `
        <div class="yds-container yds-question-view">
            <div class="yds-q-header">
                <button class="yds-back-btn" onclick="YDS.confirmExit()">✕</button>
                <div class="yds-q-info">
                    <span class="yds-q-type" style="background:${typeInfo.color}">${typeInfo.label}</span>
                    <span class="yds-q-counter">${this.questionIndex + 1}/${this.questionPool.length}</span>
                </div>
                <div class="yds-q-score">✅${this.score.correct} ❌${this.score.wrong}</div>
            </div>

            ${timerHtml}
            <div class="yds-progress-bar"><div class="yds-progress-fill" style="width:${progress}%;background:${typeInfo.color}"></div></div>

            ${examBadge}
            ${q.passage ? `<div class="yds-passage">${q.passage}</div>` : ''}

            <div class="yds-q-stem">${q.stem}</div>

            ${q.tip ? `<div class="yds-strategy-tip">💡 ${q.tip}</div>` : ''}

            <div class="yds-options" id="ydsOptions">
                ${q.opts.map((opt, i) => `
                    <button class="yds-opt-btn" data-idx="${i}" onclick="YDS.handleAnswer(${i})">
                        <span class="yds-opt-letter">${String.fromCharCode(65 + i)}</span>
                        <span class="yds-opt-text">${opt}</span>
                    </button>
                `).join('')}
            </div>

            <div class="yds-explanation" id="ydsExplanation" style="display:none"></div>
        </div>`;

        // Scroll to top on each new question
        overlay.scrollTop = 0;
    },

    // === CEVAP İŞLEME ===
    handleAnswer(selectedIdx) {
        const q = this.currentQuestion;
        const isCorrect = selectedIdx === q.correct;
        const btns = document.querySelectorAll('.yds-opt-btn');

        btns.forEach((btn, i) => {
            btn.disabled = true;
            btn.onclick = null;
            if (i === q.correct) btn.classList.add('yds-opt-correct');
            if (i === selectedIdx && !isCorrect) btn.classList.add('yds-opt-wrong');
        });

        if (isCorrect) {
            this.score.correct++;
            if (typeof AudioController !== 'undefined') AudioController.playTone('success');
        } else {
            this.score.wrong++;
            if (typeof AudioController !== 'undefined') AudioController.playTone('error');
            this.trackWeakness(q);
        }
        this.score.total++;
        this.saveProgress(q, isCorrect);

        // Kategori istatistikleri takibi
        const ct = q.type || 'unknown';
        if (!this.categoryStats) this.categoryStats = {};
        if (!this.categoryStats[ct]) this.categoryStats[ct] = {correct:0,wrong:0};
        if (isCorrect) this.categoryStats[ct].correct++;
        else this.categoryStats[ct].wrong++;

        // Açıklama göster
        const expEl = document.getElementById('ydsExplanation');
        if (expEl) {
            expEl.style.display = 'block';
            expEl.innerHTML = `
                <div class="yds-exp-header ${isCorrect ? 'yds-exp-correct' : 'yds-exp-wrong'}">
                    ${isCorrect ? '✅ Doğru!' : '❌ Yanlış!'}
                    <span>Doğru Cevap: ${String.fromCharCode(65 + q.correct)}</span>
                </div>
                ${q.explain ? `<div class="yds-exp-body">${q.explain}</div>` : ''}
                ${q.tactic ? `<div class="yds-exp-tactic">🎯 TAKTİK: ${q.tactic}</div>` : ''}
                <button class="yds-next-btn" onclick="YDS.nextQuestion()">
                    ${this.questionIndex + 1 < this.questionPool.length ? 'Sonraki Soru →' : 'Sonuçları Gör'}
                </button>
            `;
        }
    },

    nextQuestion() {
        this.questionIndex++;
        this.showQuestion();
    },

    // === SONUÇ EKRANI ===
    showResults() {
        if (this.examTimer) { clearInterval(this.examTimer); this.examTimer = null; }
        const pct = this.score.total > 0 ? Math.round((this.score.correct / this.score.total) * 100) : 0;
        const modeKey = this.currentMode.replace('exam_','');
        const typeInfo = this.TYPES[modeKey] || this.TYPES[this.currentMode] || { label: "Sonuçlar", color: "#6366f1" };
        const grade = pct >= 90 ? 'S' : pct >= 80 ? 'A' : pct >= 70 ? 'B' : pct >= 60 ? 'C' : pct >= 50 ? 'D' : 'F';
        const gradeColors = { S: '#f59e0b', A: '#22c55e', B: '#3b82f6', C: '#8b5cf6', D: '#f97316', F: '#ef4444' };

        // Kategori dağılımı HTML
        let catBreakdown = '';
        if (this.categoryStats && Object.keys(this.categoryStats).length > 1) {
            const catRows = Object.entries(this.categoryStats).map(([type, stats]) => {
                const ti = this.TYPES[type] || {label:type, icon:'', color:'#888'};
                const total = stats.correct + stats.wrong;
                const catPct = total > 0 ? Math.round((stats.correct / total) * 100) : 0;
                const barColor = catPct >= 70 ? '#22c55e' : catPct >= 50 ? '#f59e0b' : '#ef4444';
                return `<div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06)">
                    <span style="font-size:.8rem;min-width:100px;color:#aaa">${ti.icon} ${ti.label.replace(/^[^\s]+\s/, '')}</span>
                    <div style="flex:1;height:6px;background:rgba(255,255,255,.08);border-radius:3px;overflow:hidden">
                        <div style="width:${catPct}%;height:100%;background:${barColor};border-radius:3px"></div>
                    </div>
                    <span style="font-size:.75rem;color:${barColor};font-weight:700;min-width:40px;text-align:right">${catPct}%</span>
                </div>`;
            }).join('');
            catBreakdown = `<div style="margin-top:16px;text-align:left;width:100%">
                <div style="font-size:.75rem;color:#888;text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px">Kategori Dağılımı</div>
                ${catRows}
            </div>`;
        }

        // Sınav modunda tahmini YDS puanı
        const ydsScoreHtml = this.isExamMode ? `<div style="margin-top:12px;padding:12px;background:rgba(99,102,241,.1);border-radius:10px;text-align:center">
            <div style="font-size:.75rem;color:#818cf8;text-transform:uppercase;letter-spacing:.5px">Tahmini YDS Puanı</div>
            <div style="font-size:2rem;font-weight:900;color:#818cf8">${Math.round(pct * 0.95)}</div>
        </div>` : '';

        const overlay = document.getElementById('ydsOverlay');
        overlay.innerHTML = `
        <div class="yds-container yds-results-view">
            <div class="yds-results-card">
                <div class="yds-results-grade" style="background:${gradeColors[grade]}">${grade}</div>
                <h2 style="color:#fff">${this.isExamMode ? 'Deneme Sınavı Sonucu' : typeInfo.label}</h2>
                <div class="yds-results-pct">${pct}%</div>
                <div class="yds-results-detail">
                    <div>✅ Doğru: ${this.score.correct}</div>
                    <div>❌ Yanlış: ${this.score.wrong}</div>
                    <div>📊 Toplam: ${this.score.total}</div>
                </div>
                ${ydsScoreHtml}
                ${pct < 70 ? '<div class="yds-results-advice">⚠️ Bu konuya daha fazla çalışman gerekiyor!</div>' : ''}
                ${pct >= 70 && pct < 90 ? '<div class="yds-results-advice" style="background:rgba(59,130,246,.1);color:#60a5fa;border-color:rgba(59,130,246,.2)">💪 İyi gidiyorsun, biraz daha pratik yap!</div>' : ''}
                ${pct >= 90 ? '<div class="yds-results-advice yds-advice-good">🏆 Mükemmel! Bu konuda çok iyisin!</div>' : ''}
                ${catBreakdown}
            </div>
            <div class="yds-results-actions">
                <button class="yds-action-btn" onclick="YDS.startMode('${modeKey}')">🔄 Tekrarla</button>
                <button class="yds-action-btn" onclick="YDS.openMenu()">📋 Ana Menü</button>
            </div>
        </div>`;

        if (this.isExamMode) this.saveExamResult(pct);
    },

    // === DENEME SINAVI ===
    startExam(type) {
        this.isExamMode = true;
        this.currentMode = 'exam_' + type;
        this.questionIndex = 0;
        this.score = { correct: 0, wrong: 0, total: 0 };
        this.examAnswers = {};
        this.categoryStats = {};

        const minutes = type === 'full' ? 150 : 40;
        this.examTimeLeft = minutes * 60;

        // Tüm soru tiplerinden karışık seç
        if (type === 'full') {
            this.questionPool = this.buildFullExam();
        } else {
            this.questionPool = this.buildMiniExam();
        }

        if (this.questionPool.length === 0) {
            this.showToast('Yeterli soru bulunamadı!');
            return;
        }

        this.startExamTimer();
        this.showQuestion();
    },

    startExamTimer() {
        if (this.examTimer) clearInterval(this.examTimer);
        this.examTimer = setInterval(() => {
            this.examTimeLeft--;
            const mins = Math.floor(this.examTimeLeft / 60);
            const secs = this.examTimeLeft % 60;
            const timerEl = document.querySelector('.yds-timer');
            if (timerEl) timerEl.textContent = `⏱️ ${mins}:${secs.toString().padStart(2, '0')}`;
            if (this.examTimeLeft <= 0) {
                clearInterval(this.examTimer);
                this.showResults();
            }
        }, 1000);
    },

    // === SORU HAVUZLARI ===
    getAllQuestions() {
        const handCrafted = window.YdsQuestionBank || [];
        const parsed = window.YdsParsedQuestions || [];
        return [...handCrafted, ...parsed];
    },

    getQuestionsForMode(type) {
        const all = this.getAllQuestions();
        // Elle yazılmış (açıklamalı) soruları önce koy
        const handCrafted = (window.YdsQuestionBank || []).filter(q => q.type === type);
        const parsed = (window.YdsParsedQuestions || []).filter(q => q.type === type);
        // Açıklamalı soruları başa, parsed soruları arkaya
        return [...handCrafted, ...parsed];
    },

    buildFullExam() {
        const all = this.getAllQuestions();
        const pool = [];
        const typeDistribution = {
            vocabulary: 6, tense: 2, preposition: 3, connector: 5,
            cloze: 10, completion: 10, translation: 6, reading: 20,
            dialogue: 5, rephrasing: 4, paragraph_completion: 4, irrelevant: 5
        };

        for (const [type, count] of Object.entries(typeDistribution)) {
            const available = all.filter(q => q.type === type);
            this.shuffleArray(available);
            pool.push(...available.slice(0, count));
        }

        return pool.length >= 30 ? pool : [...all].slice(0, 80);
    },

    buildMiniExam() {
        const all = this.getAllQuestions();
        const copy = [...all];
        this.shuffleArray(copy);
        return copy.slice(0, 20);
    },

    // === WEAKNESS TRACKER ===
    trackWeakness(question) {
        const data = JSON.parse(localStorage.getItem('yds_weaknesses') || '{}');
        const type = question.type || 'unknown';
        if (!data[type]) data[type] = { wrong: 0, total: 0, questions: [] };
        data[type].wrong++;
        data[type].total++;
        if (question.stem) {
            data[type].questions.push({
                stem: question.stem.substring(0, 100),
                time: Date.now()
            });
        }
        localStorage.setItem('yds_weaknesses', JSON.stringify(data));
    },

    startWeaknessMode() {
        const data = JSON.parse(localStorage.getItem('yds_weaknesses') || '{}');
        const weakest = Object.entries(data)
            .filter(([,v]) => v.wrong > 0)
            .sort((a, b) => (b[1].wrong / Math.max(b[1].total, 1)) - (a[1].wrong / Math.max(a[1].total, 1)));

        if (weakest.length === 0) {
            this.showToast('Henüz yeterli veri yok. Önce biraz çalış!');
            return;
        }

        // En zayıf 3 konudan sorular
        this.currentMode = 'weakness';
        this.questionPool = [];
        const bank = window.YdsQuestionBank || [];
        for (const [type] of weakest.slice(0, 3)) {
            const qs = bank.filter(q => q.type === type);
            this.shuffleArray(qs);
            this.questionPool.push(...qs.slice(0, 5));
        }
        this.shuffleArray(this.questionPool);
        this.questionIndex = 0;
        this.score = { correct: 0, wrong: 0, total: 0 };
        this.isExamMode = false;

        if (this.questionPool.length === 0) {
            this.showToast('Zayıf konularda yeterli soru yok!');
            return;
        }
        this.showQuestion();
    },

    // === İLERLEME TAKİBİ ===
    saveProgress(question, isCorrect) {
        const data = JSON.parse(localStorage.getItem('yds_progress') || '{}');
        const type = question.type || 'unknown';
        if (!data[type]) data[type] = { correct: 0, total: 0 };
        data[type].total++;
        if (isCorrect) data[type].correct++;
        localStorage.setItem('yds_progress', JSON.stringify(data));
    },

    getStats() {
        const progress = JSON.parse(localStorage.getItem('yds_progress') || '{}');
        const history = JSON.parse(localStorage.getItem('yds_exam_history') || '[]');
        let totalCorrect = 0, totalAnswered = 0;
        Object.values(progress).forEach(p => { totalCorrect += p.correct; totalAnswered += p.total; });
        const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
        const estimatedScore = accuracy > 0 ? Math.round(accuracy * 0.95) : '--';
        return { totalAnswered, accuracy, examsTaken: history.length, estimatedScore };
    },

    getModeProgress(type) {
        const data = JSON.parse(localStorage.getItem('yds_progress') || '{}');
        if (!data[type]) return 0;
        return data[type].total > 0 ? Math.round((data[type].correct / data[type].total) * 100) : 0;
    },

    saveExamResult(pct) {
        const history = JSON.parse(localStorage.getItem('yds_exam_history') || '[]');
        history.push({ date: Date.now(), score: pct, correct: this.score.correct, total: this.score.total, mode: this.currentMode });
        localStorage.setItem('yds_exam_history', JSON.stringify(history));
    },

    renderHistory() {
        const history = JSON.parse(localStorage.getItem('yds_exam_history') || '[]');
        if (history.length === 0) return '<div class="yds-empty">Henüz deneme sınavı çözmedin</div>';
        return history.slice(-5).reverse().map(h => {
            const d = new Date(h.date);
            return `<div class="yds-history-item"><span>${d.toLocaleDateString('tr')}</span><span>${h.correct}/${h.total}</span><span class="yds-history-score">${h.score}%</span></div>`;
        }).join('');
    },

    // === UTILITIES ===
    confirmExit() {
        if (this.examTimer) { clearInterval(this.examTimer); this.examTimer = null; }
        if (this.score.total > 0) {
            // Özel çıkış modalı göster
            const modal = document.createElement('div');
            modal.id = 'ydsExitModal';
            modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.7);z-index:9999;display:flex;align-items:center;justify-content:center;animation:ydsSlideUp .2s ease';
            modal.innerHTML = `
                <div style="background:#1a1a2e;border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:28px 24px;max-width:320px;text-align:center;margin:0 16px">
                    <div style="font-size:2rem;margin-bottom:12px">⚠️</div>
                    <div style="color:#fff;font-size:1rem;font-weight:700;margin-bottom:6px">Çıkmak istediğine emin misin?</div>
                    <div style="color:#888;font-size:.82rem;margin-bottom:20px">İlerleme kaybedilecek. (${this.score.correct}/${this.score.total} doğru)</div>
                    <div style="display:flex;gap:10px">
                        <button onclick="document.getElementById('ydsExitModal').remove();${this.isExamMode ? 'YDS.startExamTimer()' : ''}" style="flex:1;padding:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:12px;color:#aaa;font-weight:600;font-size:.9rem;cursor:pointer">Hayır, Devam Et</button>
                        <button onclick="document.getElementById('ydsExitModal').remove();YDS.openMenu()" style="flex:1;padding:12px;background:linear-gradient(135deg,#ef4444,#dc2626);border:none;border-radius:12px;color:#fff;font-weight:700;font-size:.9rem;cursor:pointer">Evet, Çık</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        } else { this.openMenu(); }
    },

    showToast(msg) {
        if (typeof showToast === 'function') showToast(msg);
        else alert(msg);
    },

    shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }
};

window.YDS = YDS;
