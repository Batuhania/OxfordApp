// === YÖKDİL GERÇEK SINAV VERİLERİ (2019-2025) ===
// 7+ sınav, 560+ soru analizi sonucu derlenmiştir
// freq: 3=çok sık, 2=sık, 1=orta

// ============================================================
// 1. AKADEMİK KELİME BANKASI (Gerçek sınavlarda şık olarak çıkmış)
// ============================================================
const YokdilWords = [
    // === FİİLLER — EN ÇOK ÇIKAN (Sınavın favorileri) ===
    { w: "undermine", m: "zayıflatmak, baltalamak, altını oymak", syn: "weaken, sabotage, subvert", col: "undermine confidence / authority / stability", freq: 3, tip: "❗ Politik/ekonomik kriz metinlerinde doğru şık favorisi" },
    { w: "foster", m: "teşvik etmek, beslemek, geliştirmek", syn: "promote, encourage, nurture", col: "foster growth / development / cooperation", freq: 3, tip: "➕ Olumlu sosyal gelişim cümlelerinin favorisi" },
    { w: "implement", m: "uygulamak, yürürlüğe koymak", syn: "execute, carry out, enforce", col: "implement a policy / strategy / reform", freq: 3, tip: "Politika/kural hayata geçirme metinlerinde çıkar" },
    { w: "determine", m: "belirlemek, saptamak", syn: "establish, ascertain, decide", col: "determine the outcome / factors / cause", freq: 3, tip: "Bir şeyin başka bir şeyi nasıl şekillendirdiğini anlatır" },
    { w: "fluctuate", m: "dalgalanmak, inip çıkmak", syn: "vary, oscillate, waver", col: "prices fluctuate / fluctuate between / wildly", freq: 3, tip: "📈 Ekonomik göstergeler için kullanılır" },
    { w: "trigger", m: "tetiklemek, harekete geçirmek", syn: "cause, activate, provoke", col: "trigger a response / crisis / debate", freq: 3 },
    { w: "allocate", m: "tahsis etmek, ayırmak", syn: "assign, distribute, designate", col: "allocate funds / resources / budget", freq: 3 },
    { w: "retain", m: "sürdürmek, korumak, muhafaza etmek", syn: "keep, maintain, preserve", col: "retain control / traditions / a positive view", freq: 3, tip: "2024: 'Maori society has generally retained a positive view'" },
    { w: "influence", m: "etkilemek, tesir etmek", syn: "affect, impact, shape", col: "influence behaviour / decisions / outcomes", freq: 3 },
    { w: "require", m: "gerektirmek, şart koşmak", syn: "need, demand, necessitate", col: "require attention / skills / adherence", freq: 3 },
    { w: "reveal", m: "ortaya çıkarmak, göstermek", syn: "uncover, unearth, discover, disclose", col: "reveal the truth / findings / a secret", freq: 3, tip: "Eşanlamlıları: uncover = unearth = discover" },
    { w: "emerge", m: "ortaya çıkmak, belirmek", syn: "appear, surface, arise", col: "emerge from / problems emerge / newly emerged", freq: 3 },
    { w: "assess", m: "değerlendirmek, ölçmek", syn: "evaluate, appraise, judge", col: "assess the situation / impact / performance", freq: 3 },
    { w: "comprise", m: "kapsamak, oluşmak", syn: "consist of, include, contain", col: "comprise of / is comprised of", freq: 2 },
    { w: "diminish", m: "azalmak, küçülmek", syn: "decrease, reduce, lessen", col: "diminish the value / impact / importance", freq: 2 },
    { w: "enhance", m: "geliştirmek, artırmak, iyileştirmek", syn: "improve, boost, augment", col: "enhance performance / quality / skills", freq: 3 },
    { w: "ensure", m: "sağlamak, garanti etmek", syn: "guarantee, make certain, secure", col: "ensure safety / quality / success", freq: 3 },
    { w: "facilitate", m: "kolaylaştırmak, olanak sağlamak", syn: "ease, assist, enable", col: "facilitate learning / trade / communication", freq: 2 },
    { w: "generate", m: "üretmek, oluşturmak, meydana getirmek", syn: "produce, create, yield", col: "generate income / interest / electricity", freq: 2 },
    { w: "impose", m: "dayatmak, zorla kabul ettirmek", syn: "enforce, inflict, dictate", col: "impose restrictions / sanctions / a ban", freq: 2 },
    { w: "incorporate", m: "dahil etmek, bünyesine katmak", syn: "include, integrate, absorb", col: "incorporate into / incorporate changes", freq: 2 },
    { w: "indicate", m: "göstermek, belirtmek, işaret etmek", syn: "show, suggest, imply", col: "indicate that / results indicate / clearly", freq: 3 },
    { w: "interpret", m: "yorumlamak, anlamlandırmak", syn: "explain, construe, decipher", col: "interpret data / the law / results", freq: 2 },
    { w: "maintain", m: "sürdürmek, korumak, iddia etmek", syn: "sustain, preserve, uphold", col: "maintain order / standards / a balance", freq: 3 },
    { w: "modify", m: "değiştirmek, uyarlamak", syn: "alter, adjust, adapt", col: "modify behaviour / design / approach", freq: 2 },
    { w: "obtain", m: "elde etmek, edinmek", syn: "acquire, get, secure", col: "obtain permission / results / information", freq: 2 },
    { w: "perceive", m: "algılamak, kavramak", syn: "sense, recognize, detect", col: "perceive as / widely perceived", freq: 2 },
    { w: "pursue", m: "peşinden gitmek, takip etmek, sürdürmek", syn: "follow, seek, chase", col: "pursue a career / goal / interest", freq: 2 },
    { w: "sustain", m: "sürdürmek, devam ettirmek, desteklemek", syn: "maintain, support, uphold", col: "sustain growth / life / interest", freq: 2 },
    { w: "undergo", m: "geçirmek, maruz kalmak, uğramak", syn: "experience, endure, go through", col: "undergo surgery / changes / transformation", freq: 2 },

    // === SIFATLAR — EN ÇOK ÇIKAN ===
    { w: "vulnerable", m: "savunmasız, kırılgan, hassas", syn: "susceptible, exposed, at risk", col: "vulnerable to / vulnerable groups / economically", freq: 3, tip: "🛡️ Kriz metinlerinde etkilenen grupları tanımlar" },
    { w: "susceptible", m: "duyarlı, yatkın, etkilenmeye açık", syn: "vulnerable, prone, liable", col: "susceptible to disease / influence / change", freq: 3 },
    { w: "profound", m: "derin, köklü, esaslı", syn: "deep, significant, far-reaching", col: "profound impact / effect / change / influence", freq: 3, tip: "Büyük çaplı değişimleri anlatır (Sanayi Devrimi vb.)" },
    { w: "crucial", m: "çok önemli, kritik, hayati", syn: "vital, essential, pivotal", col: "crucial role / factor / importance / moment", freq: 3 },
    { w: "inevitable", m: "kaçınılmaz, önlenemez", syn: "unavoidable, inescapable, certain", col: "inevitable consequence / result / decline", freq: 3 },
    { w: "accessible", m: "ulaşılabilir, erişilebilir", syn: "available, reachable, obtainable", col: "make accessible / widely accessible / easily", freq: 3, tip: "2025: 'make knowledge widely accessible to public'" },
    { w: "adverse", m: "olumsuz, ters, zararlı", syn: "unfavorable, negative, detrimental", col: "adverse effects / conditions / impact", freq: 2 },
    { w: "considerable", m: "önemli, hatırı sayılır, büyük", syn: "significant, substantial, notable", col: "considerable amount / effort / impact", freq: 2 },
    { w: "conventional", m: "geleneksel, alışılagelen", syn: "traditional, standard, orthodox", col: "conventional methods / wisdom / approach", freq: 2 },
    { w: "diverse", m: "çeşitli, farklı, çok yönlü", syn: "varied, different, assorted", col: "diverse population / range / perspectives", freq: 2 },
    { w: "prevalent", m: "yaygın, sık görülen", syn: "widespread, common, pervasive", col: "highly prevalent / increasingly prevalent", freq: 2 },
    { w: "coherent", m: "tutarlı, bağdaşık, anlaşılır", syn: "consistent, logical, clear", col: "coherent strategy / argument / narrative", freq: 1 },
    { w: "rigid", m: "katı, sert, esnemez", syn: "strict, inflexible, unyielding", col: "rigid rules / structure / approach", freq: 1 },
    { w: "subsequent", m: "sonraki, müteakip", syn: "following, later, ensuing", col: "subsequent events / years / studies", freq: 2 },
    { w: "substantial", m: "önemli, büyük, ciddi", syn: "considerable, significant, sizeable", col: "substantial amount / evidence / growth", freq: 2 },

    // === İSİMLER — EN ÇOK ÇIKAN ===
    { w: "deficit", m: "açık, eksiklik, zarar", syn: "shortage, deficiency, shortfall", col: "budget deficit / trade deficit / attention deficit", freq: 3, tip: "Ekonomi metinlerinin vazgeçilmez kelimesi" },
    { w: "intervention", m: "müdahale, araya girme", syn: "interference, involvement, action", col: "military intervention / government intervention", freq: 2 },
    { w: "correlation", m: "bağıntı, ilişki, korelasyon", syn: "connection, relationship, link", col: "strong correlation / correlation between", freq: 2 },
    { w: "scarcity", m: "kıtlık, azlık, yetersizlik", syn: "shortage, lack, insufficiency", col: "scarcity of resources / water scarcity", freq: 2, tip: "Kaynak sınırlılığı — sosyal bilimlerin temel taşı" },
    { w: "approach", m: "yaklaşım, yöntem, tutum", syn: "method, strategy, technique", col: "new approach / scientific approach / take an approach", freq: 3 },
    { w: "incentive", m: "teşvik, özendirme, motivasyon", syn: "motivation, stimulus, inducement", col: "financial incentive / provide incentive / strong", freq: 2 },
    { w: "notion", m: "kavram, fikir, düşünce", syn: "concept, idea, belief", col: "the notion that / dismiss the notion / preconceived", freq: 2 },
    { w: "prospect", m: "olasılık, beklenti, umut", syn: "possibility, outlook, chance", col: "future prospects / job prospects / prospect of", freq: 2 },
    { w: "scrutiny", m: "inceleme, denetim, gözetim", syn: "examination, inspection, investigation", col: "under scrutiny / close scrutiny / public scrutiny", freq: 1 },
    { w: "awareness", m: "farkındalık, bilinç, duyarlılık", syn: "consciousness, recognition, understanding", col: "raise awareness / public awareness / self-awareness", freq: 2 },
];

// ============================================================
// 2. PHRASAL VERB'LER (Her sınavda 1-2 soru — garanti puan)
// ============================================================
const YokdilPhrasalVerbs = [
    { en: "bring about", tr: "sebep olmak, yol açmak, neden olmak", ex: "The revolution brought about significant social changes.", freq: 3 },
    { en: "depend on", tr: "bağlı olmak, güvenmek, -e bağlı olmak", ex: "Economic growth depends on stable political conditions.", freq: 3 },
    { en: "account for", tr: "oluşturmak, tekabül etmek / açıklamak", ex: "Women account for more than half of the global agricultural workforce.", freq: 3, tip: "İki anlamı var: 1) istatistiksel oran 2) açıklama" },
    { en: "look for", tr: "aramak", ex: "Immigrants look for a more desirable environment in which to live.", freq: 3 },
    { en: "consist of", tr: "-den oluşmak, içermek", ex: "The exam consists of 80 questions covering various topics.", freq: 3 },
    { en: "set up", tr: "kurmak, oluşturmak, tesis etmek", ex: "The government set up a new committee to investigate the issue.", freq: 3 },
    { en: "come up with", tr: "bulmak, ortaya çıkmak (fikir vb.)", ex: "Scientists came up with a new theory to explain the phenomenon.", freq: 2 },
    { en: "turn down", tr: "reddetmek, geri çevirmek", ex: "The committee turned down the proposal for budget reasons.", freq: 2 },
    { en: "fall behind", tr: "geride kalmak, geri düşmek", ex: "Students who fall behind in school often face social difficulties.", freq: 2 },
    { en: "carry out", tr: "yürütmek, gerçekleştirmek, uygulamak", ex: "Researchers carried out a comprehensive study on child development.", freq: 2 },
    { en: "give rise to", tr: "yol açmak, ortaya çıkmasına neden olmak", ex: "Rapid urbanization gave rise to numerous social problems.", freq: 2 },
    { en: "point out", tr: "belirtmek, işaret etmek, dikkat çekmek", ex: "Historians point out that ancient civilizations had complex systems.", freq: 2 },
    { en: "take on", tr: "üstlenmek, yüklenmek", ex: "Taking on extra responsibilities can reduce stress.", freq: 1 },
    { en: "deal with", tr: "ilgilenmek, başa çıkmak, ele almak", ex: "The study deals with the effects of social media on youth.", freq: 2 },
    { en: "lead to", tr: "yol açmak, -e neden olmak", ex: "Poor economic policies can lead to widespread unemployment.", freq: 3 },
];

// ============================================================
// 3. BAĞLAÇLAR — SINAV MATEMATİĞİ İLE
// ============================================================
const YokdilConnectors = {
    contrast: {
        label: "⚡ Zıtlık (Her sınavda 10-15 kez!)",
        tip: "Cümlenin bir tarafı (+) ise diğer tarafı (-) olmalı. 'Although enflasyon yükseldi (+sorun), büyüme devam etti (+olumlu)' gibi.",
        items: [
            { en: "although", tr: "her ne kadar, -e rağmen", freq: 65, rule: "Yan cümlecik başlatır. Virgülden sonra ZIT anlam gelir." },
            { en: "even though", tr: "-e rağmen (vurgulu)", freq: 16, rule: "Although'dan daha güçlü vurgu." },
            { en: "despite", tr: "-e rağmen", freq: 25, rule: "Sonrasında İSİM veya V-ing gelir (despite the rain / despite being)." },
            { en: "in spite of", tr: "-e rağmen", freq: 4, rule: "Despite ile aynı. Sonra İSİM gelir." },
            { en: "however", tr: "ancak, bununla birlikte", freq: 31, rule: "İki bağımsız cümle arasında kullanılır. Virgül + however + virgül." },
            { en: "whereas", tr: "oysa, halbuki", freq: 9, rule: "İki zıt durumu karşılaştırır." },
            { en: "while", tr: "oysa, iken, -e rağmen", freq: 32, rule: "Hem zıtlık hem eşzamanlılık bildirir. Bağlama bak!" },
            { en: "unlike", tr: "aksine, -den farklı olarak", freq: 9, rule: "İsim + unlike + isim karşılaştırması." },
            { en: "as opposed to", tr: "aksine, -in tersine", freq: 3, rule: "Kıyaslama yapar. 'X as opposed to Y'" },
            { en: "on the other hand", tr: "öte yandan, diğer taraftan", freq: 3, rule: "İkinci bakış açısını sunar." },
            { en: "nevertheless", tr: "yine de, buna rağmen", freq: 1, rule: "However ile aynı işlev, daha resmi." },
            { en: "yet", tr: "yine de, ama, fakat", freq: 46, rule: "But ile aynı ama daha güçlü." },
            { en: "conversely", tr: "tersine, aksine", freq: 1, rule: "Tam tersi durumu ifade eder." }
        ]
    },
    cause: {
        label: "🔗 Sebep-Sonuç (İkinci en sık)",
        tip: "Neden-sonuç ilişkisi kurar. 'Given that' ÖSYM'nin çok sevdiği bir yapıdır.",
        items: [
            { en: "because", tr: "çünkü, -dığı için", freq: 46, rule: "Neden bildirir. Because + cümle." },
            { en: "since", tr: "madem, -den beri, -dığı için", freq: 52, rule: "Hem neden hem zaman bildirir." },
            { en: "due to", tr: "nedeniyle, yüzünden", freq: 23, rule: "Sonra İSİM gelir. 'due to the lack of'" },
            { en: "as a result", tr: "sonuç olarak, bunun sonucunda", freq: 11, rule: "Sonuç cümlesini başlatır." },
            { en: "therefore", tr: "bu nedenle, dolayısıyla", freq: 3, rule: "Mantıksal çıkarım bildirir." },
            { en: "thus", tr: "böylece, bu şekilde", freq: 8, rule: "Therefore ile aynı, daha akademik." },
            { en: "consequently", tr: "sonuç olarak, bundan ötürü", freq: 2, rule: "Resmi sonuç ifadesi." },
            { en: "given that", tr: "göz önüne alındığında, dikkate alınırsa", freq: 5, rule: "⭐ ÖSYM'nin favorisi! Bir gerçeği kabul ederek başlar." },
            { en: "owing to", tr: "nedeniyle, -den ötürü", freq: 4, rule: "Due to ile aynı. Sonra İSİM gelir." },
            { en: "hence", tr: "bu yüzden, bundan dolayı", freq: 2, rule: "Therefore'dan daha resmi." },
            { en: "accordingly", tr: "buna göre, uygun şekilde", freq: 2, rule: "Duruma uygun hareket." }
        ]
    },
    condition: {
        label: "🔒 Koşul",
        tip: "'Unless' gizli olumsuzluk içerir: 'Unless = if...not'. Koşul gerçekleşmezse sonuç da olmaz.",
        items: [
            { en: "unless", tr: "-medikçe, -mezse", freq: 15, rule: "⚠️ 'IF NOT' demek. Gizli olumsuzluk! 'Unless costs are reduced = If costs are NOT reduced'" },
            { en: "provided that", tr: "şartıyla, koşuluyla", freq: 4, rule: "Olumlu koşul. 'Şunu yaparsan, bu olur.'" },
            { en: "as long as", tr: "-dığı sürece, -dığı müddetçe", freq: 6, rule: "Devam eden koşul bildirir." },
            { en: "in case", tr: "-e durumunda, ihtimaline karşı", freq: 15, rule: "Olası bir duruma karşı önlem alınır." },
            { en: "otherwise", tr: "aksi takdirde, yoksa", freq: 9, rule: "Koşul sağlanmazsa ne olacağını söyler." },
            { en: "even if", tr: "-se bile, olsa dahi", freq: 14, rule: "Koşul gerçekleşse bile sonuç değişmez." }
        ]
    },
    addition: {
        label: "➕ Ekleme",
        tip: "Aynı yöndeki fikirleri birbirine bağlar. Önceki cümleye ek bilgi katar.",
        items: [
            { en: "in addition", tr: "ek olarak, bunun yanı sıra", freq: 9, rule: "Aynı konuda ek bilgi." },
            { en: "furthermore", tr: "üstelik, dahası, ayrıca", freq: 3, rule: "Moreover ile aynı ama daha güçlü." },
            { en: "moreover", tr: "ayrıca, üstelik, dahası", freq: 5, rule: "Ek + güçlendirme. 'Ayrıca' + önemli bilgi." },
            { en: "besides", tr: "bunun yanı sıra, üstelik", freq: 2, rule: "Ek bilgi, genellikle destek amaçlı." },
            { en: "likewise", tr: "aynı şekilde, benzer olarak", freq: 4, rule: "Benzer bir durumu ekler." },
            { en: "similarly", tr: "benzer şekilde", freq: 4, rule: "Paralellik kurar." },
            { en: "not only...but also", tr: "sadece... değil, aynı zamanda", freq: 5, rule: "İkili bağlaç. İlk yarıda 'not only', ikincide 'but also'." }
        ]
    },
    purpose: {
        label: "🎯 Amaç",
        tip: "Bir eylemin amacını belirtir.",
        items: [
            { en: "in order to", tr: "amacıyla, -mek için", freq: 9, rule: "Sonra fiil (V1) gelir." },
            { en: "so that", tr: "böylece, -sın diye", freq: 12, rule: "Sonra can/could/will/would + fiil gelir." },
            { en: "so as to", tr: "-mek amacıyla", freq: 1, rule: "In order to ile aynı, daha resmi." }
        ]
    },
    correlative: {
        label: "🔄 İkili Bağlaçlar (Garanti soru!)",
        tip: "İlk 20 soruda mutlaka çıkar. Boşluktan sonra sıfat/zarf varsa so...that, isim varsa such...that ara.",
        items: [
            { en: "so...that", tr: "o kadar...ki", freq: 8, rule: "so + SIFAT/ZARF + that. 'So advanced that...'" },
            { en: "such...that", tr: "öyle...ki", freq: 5, rule: "such + İSİM + that. 'Such a discovery that...'" },
            { en: "the more...the more", tr: "ne kadar...o kadar", freq: 4, rule: "Doğru orantı. 'The more you study, the more you learn.'" },
            { en: "both...and", tr: "hem...hem de", freq: 5, rule: "İki paralel yapıyı birleştirir." },
            { en: "either...or", tr: "ya...ya da", freq: 3, rule: "İki seçenekten birini sunar." },
            { en: "neither...nor", tr: "ne...ne de", freq: 2, rule: "İkisinin de olmadığını belirtir." },
            { en: "not only...but also", tr: "sadece...değil, aynı zamanda", freq: 5, rule: "Vurgulu ekleme. Devrik cümle yapabilir." }
        ]
    },
    prepositional: {
        label: "📌 Edat İfadeleri",
        tip: "Özellikle ilk 20 soruda ve cloze testlerde çıkar.",
        items: [
            { en: "in terms of", tr: "açısından, bakımından", freq: 6, rule: "'X açısından Y' karşılaştırması" },
            { en: "on behalf of", tr: "adına, namına", freq: 6, rule: "'Birinin adına' bir şey yapmak" },
            { en: "in contrast", tr: "aksine, buna karşılık", freq: 6, rule: "Zıtlık + edat. İki paragraf arası." },
            { en: "as soon as", tr: "-ir -mez, hemen", freq: 4, rule: "Zaman bağlacı. 'X olur olmaz Y oldu.'" },
            { en: "by means of", tr: "vasıtasıyla, aracılığıyla", freq: 1, rule: "Araç/yöntem belirtir." },
            { en: "in the hope of", tr: "umuduyla, ümidiyle", freq: 3, rule: "Umut belirtir. Sonra V-ing gelir." },
            { en: "rather than", tr: "-den ziyade, yerine", freq: 4, rule: "Tercih belirtir. 'X rather than Y'" },
            { en: "that is", tr: "yani, diğer bir deyişle", freq: 15, rule: "Açıklama yapar. 'Yani...' anlamında." }
        ]
    }
};

// ============================================================
// 4. PREPOSITION COLLOCATION'LARI (Q9-11 için)
// ============================================================
const YokdilCollocations = [
    // Verb + Preposition
    { phrase: "depend on", tr: "bağlı olmak", ex: "Success depends on hard work." },
    { phrase: "associated with", tr: "ile ilişkili", ex: "Stress is associated with health problems." },
    { phrase: "contribute to", tr: "katkıda bulunmak", ex: "Education contributes to social development." },
    { phrase: "result in", tr: "sonuçlanmak", ex: "Deforestation results in habitat loss." },
    { phrase: "result from", tr: "-den kaynaklanmak", ex: "Many diseases result from poor nutrition." },
    { phrase: "attribute to", tr: "atfetmek", ex: "The success was attributed to teamwork." },
    { phrase: "consist of", tr: "-den oluşmak", ex: "The exam consists of 80 questions." },
    { phrase: "account for", tr: "oluşturmak / açıklamak", ex: "Exports account for 40% of GDP." },
    { phrase: "apply to", tr: "uygulanmak", ex: "These rules apply to all students." },
    { phrase: "refer to", tr: "atıfta bulunmak", ex: "The term refers to ancient practices." },
    // Noun + Preposition
    { phrase: "impact on", tr: "üzerindeki etki", ex: "Technology has a profound impact on education." },
    { phrase: "insight into", tr: "hakkında kavrayış", ex: "The study provides insight into human behaviour." },
    { phrase: "influence on", tr: "üzerindeki etki/tesir", ex: "Media has a strong influence on public opinion." },
    { phrase: "reason for", tr: "-in nedeni", ex: "The main reason for the decline is overpopulation." },
    { phrase: "approach to", tr: "-e yaklaşım", ex: "A new approach to language learning was adopted." },
    { phrase: "access to", tr: "-e erişim", ex: "Access to clean water is a basic human right." },
    { phrase: "response to", tr: "-e yanıt/tepki", ex: "In response to the crisis, new policies were implemented." },
    { phrase: "solution to", tr: "-e çözüm", ex: "There is no easy solution to the problem." },
    // Adjective + Preposition
    { phrase: "aware of", tr: "farkında", ex: "Students should be aware of cultural differences." },
    { phrase: "capable of", tr: "-e muktedir, yapabilir", ex: "Humans are capable of extraordinary achievements." },
    { phrase: "responsible for", tr: "-den sorumlu", ex: "The government is responsible for public health." },
    { phrase: "similar to", tr: "-e benzer", ex: "His approach is similar to that of his predecessors." },
    { phrase: "different from", tr: "-den farklı", ex: "Modern society is very different from ancient societies." },
];

// ============================================================
// 5. CLOZE TEST PARAGRAFLAR (Gerçek sınav temaları)
// ============================================================
const YokdilClozeTests = [
    {
        title: "Sanayi Devrimi ve Toplum",
        topic: "tarih",
        text: "The Industrial Revolution ___1___ transformed the social and economic structure of Europe. New technologies and factory systems ___2___ traditional craftsmanship, leading to mass production. ___3___ the economic benefits were substantial, the working conditions in factories were often harsh and dangerous. Child labour was ___4___ during this period, and workers had very few rights. ___5___, reformers gradually pushed for legislation to protect workers' rights and improve conditions.",
        blanks: [
            { id: 1, correct: "profoundly", opts: ["profoundly", "reluctantly", "temporarily", "arbitrarily"] },
            { id: 2, correct: "replaced", opts: ["fostered", "replaced", "retained", "assessed"] },
            { id: 3, correct: "Although", opts: ["Although", "Because", "Moreover", "Unless"] },
            { id: 4, correct: "prevalent", opts: ["vulnerable", "prevalent", "coherent", "rigid"] },
            { id: 5, correct: "Nevertheless", opts: ["Nevertheless", "Therefore", "Likewise", "Otherwise"] }
        ]
    },
    {
        title: "Psikoloji: Davranışçılık",
        topic: "psikoloji",
        text: "Behaviourism, a school of psychology that ___1___ in the early 20th century, focuses on observable behaviour rather than internal mental states. B.F. Skinner, one of its leading ___2___, argued that behaviour is shaped by its consequences. ___3___ a behaviour is followed by a reward, it is more likely to be repeated. This principle, known as operant conditioning, has been widely ___4___ in education, therapy, and animal training. ___5___ its critics argue that it oversimplifies human cognition, behaviourism remains influential in psychology.",
        blanks: [
            { id: 1, correct: "emerged", opts: ["emerged", "undermined", "fluctuated", "imposed"] },
            { id: 2, correct: "proponents", opts: ["deficits", "proponents", "correlations", "incentives"] },
            { id: 3, correct: "When", opts: ["Unless", "Although", "When", "Despite"] },
            { id: 4, correct: "implemented", opts: ["undermined", "diminished", "implemented", "fluctuated"] },
            { id: 5, correct: "Although", opts: ["Therefore", "Although", "Moreover", "As a result"] }
        ]
    },
    {
        title: "Küreselleşme ve Ticaret",
        topic: "ekonomi",
        text: "Globalisation has ___1___ interconnected the world's economies in unprecedented ways. International trade has increased dramatically, ___2___ both opportunities and challenges for developing nations. ___3___ the economic benefits of free trade are well-documented, many critics argue that it can ___4___ local industries and widen the gap between rich and poor. ___5___ these concerns, most economists agree that controlled trade policies can foster sustainable development.",
        blanks: [
            { id: 1, correct: "significantly", opts: ["significantly", "reluctantly", "intermittently", "rigidly"] },
            { id: 2, correct: "generating", opts: ["undermining", "generating", "suppressing", "diminishing"] },
            { id: 3, correct: "While", opts: ["While", "Therefore", "Unless", "Similarly"] },
            { id: 4, correct: "undermine", opts: ["enhance", "foster", "undermine", "sustain"] },
            { id: 5, correct: "Despite", opts: ["Given that", "Despite", "Because of", "In addition to"] }
        ]
    },
    {
        title: "Antik Mısır ve Hiyeroglifler",
        topic: "tarih",
        text: "For thousands of years, the meaning of Egyptian hieroglyphs ___1___ a complete mystery to scholars. The key to ___2___ them came with the discovery of the Rosetta Stone in 1799. The stone contained the same text written in three scripts, ___3___ scholars to compare and decode the symbols. ___4___ the discovery, it took more than two decades for Jean-François Champollion to fully decipher the hieroglyphic system. His breakthrough ___5___ about a revolution in the study of ancient Egyptian civilisation.",
        blanks: [
            { id: 1, correct: "remained", opts: ["remained", "emerged", "fluctuated", "generated"] },
            { id: 2, correct: "deciphering", opts: ["undermining", "fostering", "implementing", "deciphering"] },
            { id: 3, correct: "enabling", opts: ["preventing", "enabling", "restricting", "undermining"] },
            { id: 4, correct: "Despite", opts: ["Despite", "Because", "Unless", "Therefore"] },
            { id: 5, correct: "brought", opts: ["brought", "turned", "fell", "depended"] }
        ]
    },
    {
        title: "Göç ve Kimlik",
        topic: "sosyoloji",
        text: "Migration has always been a ___1___ part of human history. People move across borders for various reasons, ___2___ economic opportunities, political freedom, and personal safety. ___3___, the process of adapting to a new culture can be extremely challenging. Immigrants often struggle to ___4___ their cultural identity while integrating into the host society. Research suggests that communities that embrace cultural diversity tend to be more ___5___ and innovative.",
        blanks: [
            { id: 1, correct: "fundamental", opts: ["rigid", "fundamental", "adverse", "tentative"] },
            { id: 2, correct: "including", opts: ["despite", "including", "unless", "whereas"] },
            { id: 3, correct: "However", opts: ["However", "Therefore", "Likewise", "Given that"] },
            { id: 4, correct: "retain", opts: ["undermine", "retain", "impose", "fluctuate"] },
            { id: 5, correct: "resilient", opts: ["vulnerable", "susceptible", "rigid", "resilient"] }
        ]
    },
    {
        title: "Yapay Zeka ve Toplum",
        topic: "teknoloji",
        text: "Artificial intelligence has ___1___ as one of the most transformative technologies of the 21st century. Its applications now ___2___ various sectors, from healthcare diagnostics to financial forecasting. ___3___, there are growing concerns about the ethical implications of AI, particularly regarding data privacy and algorithmic bias. Experts argue that ___4___ regulations should be established to ___5___ that AI development remains beneficial to society.",
        blanks: [
            { id: 1, correct: "emerged", opts: ["emerged", "ceased", "fluctuated", "retained"] },
            { id: 2, correct: "encompass", opts: ["undermine", "encompass", "deplete", "confine"] },
            { id: 3, correct: "However", opts: ["However", "Furthermore", "Likewise", "Accordingly"] },
            { id: 4, correct: "comprehensive", opts: ["tentative", "comprehensive", "arbitrary", "intermittent"] },
            { id: 5, correct: "ensure", opts: ["inhibit", "distort", "trigger", "ensure"] }
        ]
    },
    {
        title: "Eğitim ve Çocuk Gelişimi",
        topic: "eğitim",
        text: "Early childhood education plays a ___1___ role in cognitive and social development. Studies have consistently shown that children who receive quality education ___2___ their first years are more likely to succeed academically. ___3___ of limited resources in many developing countries, access to such programmes remains unequal. Governments are increasingly recognising the need to ___4___ in early education, as it yields ___5___ benefits for both individuals and society as a whole.",
        blanks: [
            { id: 1, correct: "crucial", opts: ["rigid", "adverse", "crucial", "tentative"] },
            { id: 2, correct: "during", opts: ["despite", "during", "unless", "although"] },
            { id: 3, correct: "Because", opts: ["Although", "Because", "Despite", "Unless"] },
            { id: 4, correct: "invest", opts: ["fluctuate", "undermine", "invest", "diminish"] },
            { id: 5, correct: "substantial", opts: ["adverse", "rigid", "tentative", "substantial"] }
        ]
    },
    {
        title: "İklim Değişikliği ve Tarım",
        topic: "coğrafya",
        text: "Climate change poses a ___1___ threat to global food security. Rising temperatures and unpredictable weather patterns are already affecting crop yields in many regions. Researchers are working to develop more ___2___ crop varieties that can withstand extreme conditions. ___3___ to these scientific efforts, many governments are also investing in sustainable agricultural practices. The success of these initiatives will largely ___4___ on international cooperation and continued research ___5___.",
        blanks: [
            { id: 1, correct: "substantial", opts: ["tentative", "arbitrary", "substantial", "intermittent"] },
            { id: 2, correct: "resilient", opts: ["susceptible", "resilient", "rigid", "ambiguous"] },
            { id: 3, correct: "In addition", opts: ["In contrast", "In addition", "Nevertheless", "Conversely"] },
            { id: 4, correct: "depend", opts: ["depend", "impose", "suppress", "cease"] },
            { id: 5, correct: "funding", opts: ["deficit", "scrutiny", "funding", "scarcity"] }
        ]
    }
];

// ============================================================
// 6. CÜMLE TAMAMLAMA (Gerçek sınav formatı + stratejiler)
// ============================================================
const YokdilCompletions = [
    // === ZITLIK (+/-) PATERNİ ===
    {
        stem: "Although there may be some negative consequences associated with having extremely high self-esteem, ___",
        correct: "most people with a high level of such a personal quality lead happy and productive lives.",
        opts: ["most people with a high level of such a personal quality lead happy and productive lives.", "this is particularly true for young children in developing countries.", "researchers have identified numerous factors that contribute to low confidence.", "the concept of self-worth has been studied extensively in recent decades."],
        connector: "although", polarity: "(-) → (+)", tip: "Although + olumsuz → virgülden sonra kesinlikle olumlu"
    },

    {
        stem: "Although coffee originated in Ethiopia and is grown throughout Brazil, ___",
        correct: "the largest consumers of coffee are surprisingly the Scandinavian countries.",
        opts: ["the largest consumers of coffee are surprisingly the Scandinavian countries.", "the coffee industry has been growing steadily over the past century.", "many farmers depend on coffee production for their livelihoods.", "the beverage was first introduced to Europe in the 17th century."],
        connector: "although", polarity: "üretim → şaşırtıcı tüketim", tip: "2025 Gerçek Soru: 'Rağmen' = beklenmedik sonuç"
    },

    {
        stem: "While the science of psychology may seem abstract at times, ___",
        correct: "it is a remarkably varied field with a great number of subfields.",
        opts: ["it is a remarkably varied field with a great number of subfields.", "many experiments have been conducted on animal behaviour.", "Freud's theories have been widely criticized by modern scholars.", "the human brain remains one of the least understood organs."],
        connector: "while", polarity: "soyut(-) → çeşitli/somut(+)", tip: "While + soyut → pratik/çeşitli (+)"
    },

    {
        stem: "Despite the significant advances in medical technology over the past century, ___",
        correct: "many diseases in developing countries remain difficult to treat due to lack of resources.",
        opts: ["many diseases in developing countries remain difficult to treat due to lack of resources.", "hospitals have become more efficient at diagnosing various conditions.", "the pharmaceutical industry has experienced unprecedented growth.", "researchers have identified the genetic basis of several hereditary conditions."],
        connector: "despite", polarity: "ilerleme(+) → sorun devam(-)", tip: "Despite + olumlu gelişme → olumsuz gerçeklik"
    },

    // === SEBEP-SONUÇ PATERNİ ===
    {
        stem: "___, the researchers were unable to establish a clear causal relationship between the two variables.",
        correct: "Despite the substantial amount of data collected",
        opts: ["Despite the substantial amount of data collected", "As a result of the comprehensive analysis conducted", "Since the preliminary findings were conclusive", "Because the hypothesis was validated by all experiments"],
        connector: "despite", polarity: "çok veri(+) → belirsiz sonuç(-)", tip: "Boşluk başta = bağlacı bul, cümlenin sonuyla uyumla"
    },

    // === BAĞLAÇ SEÇİMİ ===
    {
        stem: "The study was considered groundbreaking ___ its methodology was later questioned by other scholars.",
        correct: "even though",
        opts: ["even though", "because", "so that", "as long as"],
        type: "connector", tip: "Övgü(+) → eleştiri(-) = zıtlık bağlacı"
    },

    {
        stem: "The government imposed strict regulations on the industry; ___, many companies found ways to circumvent them.",
        correct: "nevertheless",
        opts: ["nevertheless", "therefore", "furthermore", "consequently"],
        type: "connector", tip: "Kural(+) → aşma(-) = zıtlık"
    },

    {
        stem: "Unless adequate measures are taken to reduce carbon emissions, ___",
        correct: "global temperatures will continue to rise at an alarming rate.",
        opts: ["global temperatures will continue to rise at an alarming rate.", "renewable energy sources would have replaced fossil fuels entirely.", "the Paris Agreement will have achieved its primary objectives.", "arctic ice caps will have stabilized within the next decade."],
        connector: "unless", polarity: "önlem alınmazsa → kötü sonuç", tip: "Unless = IF NOT. Olumsuz koşul → olumsuz sonuç"
    },

    {
        stem: "Not only has the population of the city doubled in the last decade, ___",
        correct: "but its infrastructure has also undergone significant improvements.",
        opts: ["but its infrastructure has also undergone significant improvements.", "so the decline in housing quality was inevitable.", "as urban planning has consistently failed to keep pace with growth.", "yet the economic output has diminished considerably."],
        connector: "not only...but also", polarity: "artış + artış (paralel)", tip: "Not only → but also ile devam. İki paralel olumlu."
    },

    // === İKİLİ BAĞLAÇLAR ===
    {
        stem: "___ a group feels that it is bound together and organised, ___ power the group has over its members.",
        correct: "The more / the more",
        opts: ["The more / the more", "Although / yet", "Not only / but also", "Whether / or"],
        type: "connector", tip: "2024 Gerçek Soru: Doğru orantı = the more...the more"
    },

    {
        stem: "By the 20th century, photography ___ so advanced that sports ___ extensively.",
        correct: "had become / were being photographed",
        opts: ["had become / were being photographed", "became / have been photographed", "has become / are photographed", "would become / had been photographed"],
        type: "tense", tip: "By + zaman → Past Perfect (had V3). Pasif yapı: were being V3"
    },

    {
        stem: "Advances in medical technology have made it possible ___",
        correct: "to detect diseases at much earlier stages than before.",
        opts: ["to detect diseases at much earlier stages than before.", "that traditional practices are entirely eliminated from healthcare.", "for researchers to undermine public health initiatives globally.", "unless patients undergo rigorous experimental treatment protocols."],
        connector: "result", tip: "made it possible → olumlu sonuç"
    },
];

// ============================================================
// 7. STRATEJİ İPUÇLARI (Oyun içinde gösterilecek)
// ============================================================
const YokdilStrategies = [
    { category: "bağlaç", tip: "🧮 Bağlaç Matematiği: Although/Despite/While = (+) yarım → (-) yarım. Zıtlık bağlacından sonra cümlenin tonunu tersine çevir!" },
    { category: "bağlaç", tip: "⚡ 'Although' gördüğünde: Cümlenin bir tarafı OLUMSUZ ise, diğer tarafı kesinlikle OLUMLU olmalı." },
    { category: "bağlaç", tip: "🎯 'Unless' = 'IF NOT'. Gizli olumsuzluk! 'Unless costs are reduced' = 'Maliyetler düşürülMEZSE'" },
    { category: "bağlaç", tip: "📐 İkili bağlaçlar: so + SIFAT + that / such + İSİM + that. Boşluktan sonra ne geldiğine bak!" },
    { category: "bağlaç", tip: "⭐ 'Given that' ÖSYM'nin favori bağlacı! Bir gerçeği kabul ederek başlar: 'Göz önüne alındığında...'" },
    { category: "çeviri", tip: "🎯 Çeviri = Matematik! Tüm cümleyi okuma. Sadece ÖZNE + ANA FİİL eşleştir. 12 soruyu 5 dk'da bitir!" },
    { category: "çeviri", tip: "📌 Cümle Passive ise, Türkçe şıklarda sadece edilgen fiil ile bitenleri bırak → 5 şıktan 3'ü direkt elenir." },
    { category: "okuma", tip: "🚫 Çeldirici Testi: always, never, only, all, entirely → %92 YANLIŞ. Kesinlik bildiren şıklardan uzak dur!" },
    { category: "okuma", tip: "🔄 Paraphrasing: Metinde gördüğün KELİMENİN AYNISI şıkta varsa %90 çeldiricidir. Eşanlamlıyı ara!" },
    { category: "okuma", tip: "📖 'It can be inferred...' = Çıkarım sorusu. Metinde birebir yazmaz. Dolaylı anlam bul." },
    { category: "paragraf", tip: "🔗 Referans Takibi: 'These outcomes', 'Such policies', 'This approach' → Bir önceki cümleye geri bak!" },
    { category: "paragraf", tip: "⏰ İlgisiz Cümle: Konu aynı kalır ama ZAMAN veya KAPSAM birden değişirse → o cümle akışı bozuyor!" },
    { category: "paragraf", tip: "📊 Kronolojik Akış: Metin çocukluk → ergenlik → yetişkinlik diyorsa, boşluğa ARADAKİ dönem gelir." },
    { category: "genel", tip: "⏱️ Süre: Gramer+Cloze=45dk, Çeviri=10dk, Cümle Taml.=15dk, Okuma=50dk, Paragraf=25dk, Kontrol=35dk" },
    { category: "genel", tip: "🏆 Full Çekmenin Sırrı: Bağlaç matematiği + Özne-yüklem eşleştirme + Paraphrasing. Bu 3 beceri sınavın %80'ini çözer." },
];

// ============================================================
// 8. EK ALTIN KELİMELER (Kullanıcı analizinden eksik kalanlar)
// ============================================================
const YokdilExtraWords = [
    // Fiiller
    { w: "exploit", m: "sömürmek, faydalanmak", syn: "utilize, take advantage of", pol: "-", col: "exploit resources / workers", freq: 2, tip: "Tarih ve madencilik/kaynak metinlerinde çıkar" },
    { w: "hinder", m: "engellemek, ket vurmak", syn: "impede, obstruct, hamper", pol: "-", col: "hinder progress / development", freq: 2 },
    { w: "stem from", m: "-den kaynaklanmak", syn: "arise from, originate from", pol: "n", col: "stems from / stemming from", freq: 2, tip: "Phrasal verb: 'The problem stems from inequality'" },
    { w: "distinguish", m: "ayırt etmek, fark etmek", syn: "differentiate, discern, tell apart", pol: "n", col: "distinguish between / from", freq: 2 },
    { w: "overcome", m: "üstesinden gelmek, yenmek", syn: "conquer, surmount, defeat", pol: "+", col: "overcome difficulties / obstacles", freq: 2 },
    { w: "intervene", m: "müdahale etmek, araya girmek", syn: "interfere, step in, mediate", pol: "n", col: "intervene in / government intervenes", freq: 2 },
    { w: "exaggerate", m: "abartmak, büyütmek", syn: "overstate, amplify", pol: "-", col: "exaggerate the effects / claims", freq: 1 },
    { w: "abandon", m: "terk etmek, vazgeçmek, bırakmak", syn: "desert, forsake, relinquish", pol: "-", col: "abandon a project / hope / land", freq: 2 },
    { w: "endure", m: "dayanmak, katlanmak, tahammül etmek", syn: "withstand, tolerate, bear", pol: "n", col: "endure hardship / suffering", freq: 2 },
    { w: "acknowledge", m: "kabul etmek, onaylamak, tanımak", syn: "admit, recognize, accept", pol: "n", col: "acknowledge the fact / importance", freq: 2 },
    { w: "entail", m: "gerektirmek, zorunlu kılmak", syn: "require, involve, necessitate", pol: "n", col: "entail risks / costs / changes", freq: 1 },
    // Sıfatlar
    { w: "comprehensive", m: "kapsamlı, geniş çaplı", syn: "thorough, extensive, complete", pol: "+", col: "comprehensive study / review / plan", freq: 2 },
    { w: "ambiguous", m: "belirsiz, muğlak, çift anlamlı", syn: "vague, unclear, equivocal", pol: "-", col: "ambiguous results / statement / meaning", freq: 1 },
    { w: "severe", m: "şiddetli, sert, ciddi", syn: "harsh, extreme, drastic", pol: "-", col: "severe consequences / weather / punishment", freq: 2 },
    { w: "hostile", m: "düşmanca, düşman, saldırgan", syn: "aggressive, antagonistic, unfriendly", pol: "-", col: "hostile environment / attitude / forces", freq: 1 },
    { w: "reluctant", m: "isteksiz, gönülsüz", syn: "unwilling, hesitant, disinclined", pol: "-", col: "reluctant to change / accept", freq: 2, tip: "ÖSYM'nin sevdiği sıfat: 'Uzmanlar teşhis koymakta isteksizdir'" },
    { w: "willing", m: "istekli, gönüllü, razı", syn: "ready, eager, prepared", pol: "+", col: "willing to participate / accept", freq: 1 },
    { w: "scarce", m: "kıt, nadir, yetersiz", syn: "rare, insufficient, limited", pol: "-", col: "scarce resources / scarce water", freq: 2 },
    { w: "implicit", m: "üstü kapalı, ima edilen, örtük", syn: "implied, tacit, unspoken", pol: "n", col: "implicit meaning / assumption / bias", freq: 1 },
    { w: "explicit", m: "açık, net, belirgin", syn: "clear, direct, unambiguous", pol: "+", col: "explicit instructions / consent / statement", freq: 1 },
    { w: "prominent", m: "önde gelen, önemli, tanınmış", syn: "notable, distinguished, eminent", pol: "+", col: "prominent figure / role / feature", freq: 2 },
    { w: "mutual", m: "karşılıklı, ortak", syn: "reciprocal, shared, common", pol: "+", col: "mutual respect / agreement / benefit", freq: 1 },
    // Zarflar
    { w: "ultimately", m: "sonunda, nihayetinde, neticede", syn: "eventually, finally, in the end", pol: "n", col: "ultimately led to / decided / resulted", freq: 2 },
    { w: "initially", m: "başlangıçta, ilk olarak", syn: "at first, originally, to begin with", pol: "n", col: "initially believed / proposed / designed", freq: 2, tip: "Geçmiş-günümüz kıyaslaması başlatır" },
    { w: "merely", m: "sadece, yalnızca, salt", syn: "solely, only, just", pol: "n", col: "merely a / not merely / merely suggests", freq: 1, tip: "⚠️ Bu kelime şıkta varsa genelde ÇELDİRİCİDİR!" },
    { w: "gradually", m: "kademeli olarak, yavaş yavaş", syn: "slowly, progressively, steadily", pol: "n", col: "gradually increased / declined / evolved", freq: 2 },
    // İsimler
    { w: "consequence", m: "sonuç, netice", syn: "outcome, result, repercussion", pol: "n", col: "as a consequence / severe consequences", freq: 3 },
    { w: "assumption", m: "varsayım, kabul, öngörü", syn: "presumption, supposition, premise", pol: "n", col: "underlying assumption / make an assumption", freq: 2 },
    { w: "phenomenon", m: "olgu, fenomen, olay", syn: "occurrence, event, happening", pol: "n", col: "natural phenomenon / social phenomenon", freq: 2 },
    { w: "discrepancy", m: "tutarsızlık, farklılık, uyumsuzluk", syn: "inconsistency, disparity, gap", pol: "-", col: "discrepancy between / significant discrepancy", freq: 1 },
    { w: "integration", m: "entegrasyon, bütünleşme, kaynaşma", syn: "unification, incorporation, merger", pol: "+", col: "social integration / economic integration", freq: 2 },
    { w: "segregation", m: "ayrımcılık, ayrışma, tecrit", syn: "separation, isolation, division", pol: "-", col: "racial segregation / social segregation", freq: 1 },
    { w: "heritage", m: "miras, kalıt, kültürel miras", syn: "legacy, inheritance, tradition", pol: "+", col: "cultural heritage / world heritage / national", freq: 2, tip: "Kültürel metinlerde sık çıkar" },
    { w: "ancestor", m: "ata, soy, ecdat", syn: "forefather, predecessor, progenitor", pol: "n", col: "common ancestor / our ancestors", freq: 2 },
    { w: "subsistence", m: "geçim, hayatta kalma", syn: "survival, livelihood, existence", pol: "n", col: "subsistence farming / subsistence level", freq: 1, tip: "Tarım ve arkeoloji metinlerinde 'subsistence farming'" },
    { w: "welfare", m: "refah, esenlik, sosyal yardım", syn: "well-being, prosperity, benefit", pol: "+", col: "social welfare / public welfare / child welfare", freq: 2 },
    { w: "distribution", m: "dağıtım, dağılım, pay", syn: "allocation, dispersal, spread", pol: "n", col: "income distribution / wealth distribution", freq: 2 },
    { w: "expansion", m: "genişleme, yayılma, büyüme", syn: "growth, extension, enlargement", pol: "n", col: "territorial expansion / economic expansion", freq: 2 },
    { w: "extinction", m: "yok olma, nesli tükenme", syn: "disappearance, annihilation, eradication", pol: "-", col: "mass extinction / face extinction / near", freq: 2 },
    { w: "perception", m: "algı, algılama, idrak", syn: "awareness, understanding, impression", pol: "n", col: "public perception / visual perception", freq: 2 },
    { w: "trait", m: "özellik, karakter, nitelik", syn: "characteristic, feature, attribute", pol: "n", col: "personality trait / cultural trait / genetic", freq: 2 },
    { w: "prosperity", m: "refah, zenginlik, bolluk", syn: "affluence, wealth, abundance", pol: "+", col: "economic prosperity / bring prosperity", freq: 2 },
    { w: "commodity", m: "ticari mal, meta, emtia", syn: "product, goods, merchandise", pol: "n", col: "valuable commodity / agricultural commodity", freq: 1 },
];

// Merge extra words into main pool
YokdilWords.push(...YokdilExtraWords);

// ============================================================
// 9. EŞ ANLAMLI KÜMELER (Synonym Clusters — Beynin kalıcı hafızası)
// ============================================================
const YokdilSynonymClusters = [
    {
        name: "🛡️ Korumak / Sürdürmek",
        tip: "Sosyoloji metinlerinde kültürün korunması veya çevrenin sürdürülebilirliği bağlamında sürekli çıkar.",
        words: ["sustain", "retain", "preserve", "maintain"],
        context: "Kültür, çevre, sürdürülebilirlik metinleri"
    },

    {
        name: "💥 Yıkmak / Zarar Vermek",
        tip: "Savaşlar, salgın hastalıklar veya çevresel felaketler anlatılırken bu EKSİ (-) kelimeler aranmalıdır.",
        words: ["destroy", "devastate", "diminish", "disrupt", "undermine"],
        context: "Savaş, felaket, kriz metinleri"
    },

    {
        name: "🔍 Ortaya Çıkarmak / Göstermek",
        tip: "%100 Arkeoloji metinleri kelimeleridir. Kazılarda bir mezarın veya tapınağın ortaya çıkarılmasını anlatır.",
        words: ["reveal", "unearth", "uncover", "discover", "disclose"],
        context: "Arkeoloji, araştırma, keşif metinleri"
    },

    {
        name: "📈 Artırmak / Geliştirmek",
        tip: "Olumlu değişim metinlerinde kullanılır. Eğitim, teknoloji gelişimi vb.",
        words: ["enhance", "boost", "augment", "improve", "amplify"],
        context: "Eğitim, teknoloji, kalite metinleri"
    },

    {
        name: "🚫 Engellemek / Durdurmak",
        tip: "Negatif etki bildiren fiiller. Kalkınma engelleri, bürokrasi vb.",
        words: ["hinder", "impede", "obstruct", "hamper", "inhibit"],
        context: "Kalkınma engelleri, bürokrasi, kriz metinleri"
    },

    {
        name: "📊 Belirlemek / Saptamak",
        tip: "Araştırma sonuçları, istatistik verilerin yorumlanması metinlerinde.",
        words: ["determine", "establish", "ascertain", "identify", "assess"],
        context: "Araştırma, istatistik, bilimsel metinler"
    },

    {
        name: "🌱 Teşvik Etmek / Desteklemek",
        tip: "Olumlu gelişim, büyüme, destek metinlerinde en çok sorulan FİİLLER.",
        words: ["foster", "promote", "encourage", "nurture", "stimulate"],
        context: "Sosyal gelişim, eğitim, ekonomi metinleri"
    },

    {
        name: "⚖️ Gerektirmek",
        tip: "Zorunluluk bildiren fiiller. Politika ve yasal metinlerde.",
        words: ["require", "entail", "necessitate", "demand", "compel"],
        context: "Politika, yasa, zorunluluk metinleri"
    },
];

// ============================================================
// 10. POLARİTE (+/-) HIZLI QUIZ (Kelimenin yönünü bil, soruyu çöz)
// ============================================================
const YokdilPolarityWords = [
    // NEGATİF (-) KELİMELER
    { w: "vulnerable", pol: "-", tip: "Hastalıklara veya zorbalığa karşı savunmasız" },
    { w: "reluctant", pol: "-", tip: "'Uzmanlar teşhis koymakta isteksizdir...'" },
    { w: "adversely", pol: "-", tip: "Genellikle 'adversely affect' olarak çıkar" },
    { w: "shortcoming", pol: "-", tip: "Sistemlerin veya insanların eksik yönleri" },
    { w: "undermine", pol: "-", tip: "Güven, otorite, istikrar zayıflatılır" },
    { w: "hostile", pol: "-", tip: "Düşmanca çevre veya tutum" },
    { w: "scarce", pol: "-", tip: "Kıt kaynaklar" },
    { w: "severe", pol: "-", tip: "Şiddetli sonuçlar, sert cezalar" },
    { w: "deficit", pol: "-", tip: "Bütçe açığı, kaynak eksikliği" },
    { w: "hinder", pol: "-", tip: "İlerlemeyi engellemek" },
    { w: "diminish", pol: "-", tip: "Değeri veya etkiyi azaltmak" },
    { w: "segregation", pol: "-", tip: "Ayrımcılık, toplumsal bölünme" },
    { w: "extinction", pol: "-", tip: "Nesil tükenme, yok olma" },
    { w: "ambiguous", pol: "-", tip: "Belirsiz, net olmayan" },
    { w: "exploit", pol: "-", tip: "Sömürmek, kötüye kullanmak" },
    // POZİTİF (+) KELİMELER
    { w: "prosperity", pol: "+", tip: "Refah, zenginlik. 'affluent societies'" },
    { w: "accessible", pol: "+", tip: "Bilginin erişilebilirliği, kütüphane metinleri" },
    { w: "beneficial", pol: "+", tip: "Tedavilerin veya yöntemlerin faydaları" },
    { w: "foster", pol: "+", tip: "Teşvik etmek, desteklemek — en çok sorulan (+) fiil" },
    { w: "enhance", pol: "+", tip: "Geliştirmek, kaliteyi artırmak" },
    { w: "integration", pol: "+", tip: "Bütünleşme, kaynaşma" },
    { w: "comprehensive", pol: "+", tip: "Kapsamlı çalışma, geniş çaplı" },
    { w: "welfare", pol: "+", tip: "Toplumsal refah, sosyal yardım" },
    { w: "overcome", pol: "+", tip: "Zorlukların üstesinden gelmek" },
    { w: "heritage", pol: "+", tip: "Kültürel miras, korunması gereken değer" },
    { w: "profound", pol: "+", tip: "Derin, köklü, önemli — 'profound impact'" },
    { w: "crucial", pol: "+", tip: "Hayati, çok önemli — 'crucial role'" },
    { w: "willing", pol: "+", tip: "İstekli, gönüllü — reluctant'ın zıttı" },
    { w: "prominent", pol: "+", tip: "Önde gelen, önemli kişi veya özellik" },
    { w: "mutual", pol: "+", tip: "Karşılıklı saygı/fayda" },
];

// ============================================================
// 11. HİKAYELEŞTİRME PARAGRAFLARI (Bağlam içinde öğrenme)
// ============================================================
const YokdilStoryParagraphs = [
    {
        title: "Antik Şehirler ve Tarım",
        text: "Although the {expansion} of ancient cities brought about economic {prosperity}, these societies were heavily {dependent on} agriculture. During famines, people became {vulnerable} to diseases, which {adversely} affected their survival. However, modern archaeology has {unearthed} that they came up with {beneficial} methods to {sustain} their lives.",
        words: {
            "expansion": "genişleme",
            "prosperity": "refah",
            "dependent on": "bağlı",
            "vulnerable": "savunmasız",
            "adversely": "olumsuz şekilde",
            "unearthed": "ortaya çıkardı",
            "beneficial": "faydalı",
            "sustain": "sürdürmek"
        },
        questions: [
            { q: "Antik şehirlerin büyümesinin sonucu ne oldu?", a: "Ekonomik refah (prosperity) getirdi" },
            { q: "'Vulnerable' bu bağlamda ne anlama geliyor?", a: "Savunmasız — kıtlıkta hastalıklara karşı korumasız kalmak" },
            { q: "Metindeki zıtlık nerede?", a: "'Although' ile başlayan ilk cümle (+refah) ve ikinci cümle (-hastalık)" }
        ]
    },
    {
        title: "Göç ve Toplumsal Dönüşüm",
        text: "The {scarcity} of resources {triggered} mass migration in the 19th century. Immigrants were often {reluctant} to abandon their {heritage}, yet they had to {adapt} to survive. {Despite} facing {hostile} conditions, many managed to {overcome} these challenges and {contribute to} the economic {expansion} of their new homeland.",
        words: {
            "scarcity": "kıtlık",
            "triggered": "tetikledi",
            "reluctant": "isteksiz",
            "heritage": "miras, kültürel değer",
            "adapt": "uyum sağlamak",
            "Despite": "-e rağmen",
            "hostile": "düşmanca",
            "overcome": "üstesinden gelmek",
            "contribute to": "katkıda bulunmak",
            "expansion": "büyüme"
        },
        questions: [
            { q: "'Reluctant' kelimesinin kutupsal yönü nedir?", a: "Negatif (-) — isteksizlik, gönülsüzlük ifade eder" },
            { q: "Despite + hostile hangi kalıptır?", a: "Zıtlık kalıbı: olumsuz koşullara (-) rağmen olumlu sonuç (+)" },
            { q: "Bu paragraftaki phrasal verb hangisidir?", a: "'Contribute to' — katkıda bulunmak" }
        ]
    },
    {
        title: "Sanayi Devrimi ve İşçi Hakları",
        text: "The Industrial Revolution {profoundly} changed European society. While it {fostered} technological innovation, it also {undermined} workers' rights. Factory owners {exploited} laborers, including children, who {endured} {severe} working conditions. {Nevertheless}, reformers {gradually} {acknowledged} the need for change, and new laws were {implemented} to {ensure} basic labour protections.",
        words: {
            "profoundly": "derinden, köklü şekilde",
            "fostered": "teşvik etti",
            "undermined": "zayıflattı, baltaladı",
            "exploited": "sömürdü",
            "endured": "dayandı, katlandı",
            "severe": "ağır, şiddetli",
            "Nevertheless": "yine de",
            "gradually": "kademeli olarak",
            "acknowledged": "kabul etti",
            "implemented": "uygulamaya koydu",
            "ensure": "sağlamak, garanti etmek"
        },
        questions: [
            { q: "'While' bu cümlede ne işlev görüyor?", a: "Zıtlık: teknolojik ilerleme (+) ama işçi hakları zarar gördü (-)" },
            { q: "'Exploit' ve 'endure' hangi kutuptadır?", a: "İkisi de negatif (-). Sömürü ve katlanma (zorunlu dayanma)" },
            { q: "'Nevertheless' ne sinyali veriyor?", a: "Zıtlık: olumsuz koşullar (-) AMA yine de reform geldi (+)" }
        ]
    }
];

// Export
window.YokdilWords = YokdilWords;
window.YokdilPhrasalVerbs = YokdilPhrasalVerbs;
window.YokdilConnectors = YokdilConnectors;
window.YokdilCollocations = YokdilCollocations;
window.YokdilClozeTests = YokdilClozeTests;
window.YokdilCompletions = YokdilCompletions;
window.YokdilStrategies = YokdilStrategies;
window.YokdilExtraWords = YokdilExtraWords;
window.YokdilSynonymClusters = YokdilSynonymClusters;
window.YokdilPolarityWords = YokdilPolarityWords;
window.YokdilStoryParagraphs = YokdilStoryParagraphs;
