// --- AUDIO CONTROLLER (PREMIUM - SUBTLE) ---
const AudioController = {
    // Removed synthetic oscillator sounds as they felt "cheap".
    // Future: Implement high-quality MP3 sample playback if requested.
    playTone(type) {
        // Subtle Haptic Feedback for mobile (if supported)
        if (navigator.vibrate) {
            if (type === 'success') navigator.vibrate(10); // Tiny tick
            else if (type === 'error') navigator.vibrate([10, 30, 10]); // Error buzz
        }
    }
};

// --- CONFETTI ---
function fireConfetti() {
    const colors = ['#3b82f6', '#10b981', '#fbbf24', '#ef4444'];
    const canvas = document.getElementById('confetti-canvas');
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    let particles = [];
    for (let i = 0; i < 100; i++) particles.push({ x: canvas.width / 2, y: canvas.height / 2, vx: (Math.random() - 0.5) * 15, vy: (Math.random() - 0.5) * 15, color: colors[Math.floor(Math.random() * colors.length)], life: 100 });

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, i) => {
            p.x += p.vx; p.y += p.vy; p.life--; p.vy += 0.5; // gravity
            ctx.fillStyle = p.color; ctx.fillRect(p.x, p.y, 8, 8);
            if (p.life <= 0) particles.splice(i, 1);
        });
        if (particles.length > 0) requestAnimationFrame(animate);
    }
    animate();
}

// --- HELPERS ---
function speakText(txt) { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); u.lang = 'en-US'; window.speechSynthesis.speak(u); }
function showToast(m) { const t = document.getElementById('toast'); t.innerText = m; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 3000); }
function setFontSize(s) { document.documentElement.style.setProperty('--font-size-base', s + 'px'); }

// Debounce utility for performance
function debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

// Ensure global scope access if needed
window.AudioController = AudioController;
window.fireConfetti = fireConfetti;
window.speakText = speakText;
window.showToast = showToast;
window.setFontSize = setFontSize;
window.debounce = debounce;
