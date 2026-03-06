// --- THEMATIC PACKS ---

const Packs = [
    { id: 'all', name: 'Karışık (Tümü)', icon: '🌍', desc: 'Tüm kelimeler', isPro: false, filter: null },
    { id: 'basic', name: 'Temel (A1-A2)', icon: '🌱', desc: 'Başlangıç seviyesi', isPro: false, filter: (w) => w.c === 'A1' || w.c === 'A2' },
    { id: 'inter', name: 'Orta (B1-B2)', icon: '🚀', desc: 'Günlük ve İş', isPro: false, filter: (w) => w.c === 'B1' || w.c === 'B2' },
    { id: 'adv', name: 'İleri (C1-C2)', icon: '🔥', desc: 'Akademik düzey', isPro: true, filter: (w) => w.c === 'C1' || w.c === 'C2' },
    { id: 'verbs', name: 'Fiiller', icon: '🏃', desc: 'Hareket bildirenler', isPro: false, filter: (w) => w.pos === 'v' },
    { id: 'adjectives', name: 'Sıfatlar', icon: '✨', desc: 'Betimlemeler', isPro: false, filter: (w) => w.pos === 'adj' }
];

window.Packs = Packs;
