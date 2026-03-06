// --- ERROR BOUNDARY & UTILITIES ---

const ErrorHandler = {
    // Global error handler
    init() {
        window.onerror = (msg, url, line, col, error) => {
            console.error('Global Error:', { msg, url, line, col, error });
            this.showErrorToast('Bir hata oluştu. Sayfa yenilensin mi?');
            return false;
        };

        window.onunhandledrejection = (event) => {
            console.error('Unhandled Promise Rejection:', event.reason);
            this.showErrorToast('Bağlantı hatası. Tekrar deneyin.');
        };
    },

    showErrorToast(message) {
        showToast(`⚠️ ${message}`);
    },

    // Safe JSON parse
    safeJSONParse(str, fallback = null) {
        try {
            return JSON.parse(str);
        } catch (e) {
            console.warn('JSON parse failed:', e);
            return fallback;
        }
    },

    // Safe localStorage get
    getStorage(key, fallback = null) {
        try {
            const value = localStorage.getItem(key);
            if (value === null) return fallback;
            return this.safeJSONParse(value, value);
        } catch (e) {
            console.warn('Storage access failed:', e);
            return fallback;
        }
    },

    // Safe localStorage set
    setStorage(key, value) {
        try {
            const str = typeof value === 'string' ? value : JSON.stringify(value);
            localStorage.setItem(key, str);
            return true;
        } catch (e) {
            console.error('Storage write failed:', e);
            this.showErrorToast('Veri kaydedilemedi!');
            return false;
        }
    }
};

// --- KEYBOARD NAVIGATION ---
const KeyboardNav = {
    init() {
        document.addEventListener('keydown', (e) => {
            // ESC to close modals
            if (e.key === 'Escape') {
                const openModals = document.querySelectorAll('.overlay.open');
                if (openModals.length > 0) {
                    openModals.forEach(m => m.classList.remove('open'));
                    e.preventDefault();
                }
            }

            // Enter on focused card opens modal
            if (e.key === 'Enter' && document.activeElement.classList.contains('card')) {
                document.activeElement.click();
            }

            // Arrow navigation in grid
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                const cards = Array.from(document.querySelectorAll('.card'));
                const currentIndex = cards.indexOf(document.activeElement);
                if (currentIndex !== -1) {
                    const nextIndex = e.key === 'ArrowRight'
                        ? Math.min(currentIndex + 1, cards.length - 1)
                        : Math.max(currentIndex - 1, 0);
                    cards[nextIndex].focus();
                    e.preventDefault();
                }
            }
        });
    }
};

// --- FOCUS TRAP FOR MODALS ---
const FocusTrap = {
    trap(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        const focusable = modal.querySelectorAll('button, input, [tabindex]:not([tabindex="-1"])');
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        modal.addEventListener('keydown', (e) => {
            if (e.key !== 'Tab') return;

            if (e.shiftKey && document.activeElement === first) {
                last.focus();
                e.preventDefault();
            } else if (!e.shiftKey && document.activeElement === last) {
                first.focus();
                e.preventDefault();
            }
        });

        first.focus();
    }
};

// --- LOADING STATE MANAGER ---
const LoadingState = {
    show(message = 'Yükleniyor...') {
        const loader = document.getElementById('loadingScreen');
        if (loader) {
            loader.querySelector('div:last-child').textContent = message;
            loader.style.display = 'flex';
        }
    },

    hide() {
        const loader = document.getElementById('loadingScreen');
        if (loader) loader.style.display = 'none';
    },

    showButton(btn, text = '...') {
        if (!btn) return;
        btn.dataset.originalText = btn.textContent;
        btn.textContent = text;
        btn.disabled = true;
    },

    hideButton(btn) {
        if (!btn || !btn.dataset.originalText) return;
        btn.textContent = btn.dataset.originalText;
        btn.disabled = false;
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    ErrorHandler.init();
    KeyboardNav.init();
});

// Export globals
window.ErrorHandler = ErrorHandler;
window.KeyboardNav = KeyboardNav;
window.FocusTrap = FocusTrap;
window.LoadingState = LoadingState;
