// === YÖKDİL GERÇEK ÇIKMIŞ SORULAR (2021 Sosyal Bilimler) ===
// Her soru: detaylı çözüm analizi + polarite + çözme tekniği + ne isteniyor

const YokdilExamBank = [
    // ============================================================
    // 2021-YÖKDİL/1 — KELIME SORULARI (Q1-6)
    // ============================================================
    {
        exam: "2021/1", no: 1, type: "vocabulary", cat: "İsim",
        stem: "Skills assessment tests try to find out how well you are likely to satisfy the technical or operational ---- of a job.",
        opts: ["requirements", "solutions", "shortcomings", "conflicts", "punishments"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Cümledeki boşluğa anlam olarak uyan İSİM soruluyor.",
        polarity: "Cümle NÖTR/OLUMLU: 'iş'in teknik ihtiyaçlarını karşılamak' → olumlu bir amaç.",
        howToSolve: "1️⃣ 'Satisfy the ____' kalıbını bul → 'satisfy' fiili 'requirements, needs, demands' ile eşleşir.\n2️⃣ Collocation testi yap: 'satisfy solutions' ❌ | 'satisfy requirements' ✅\n3️⃣ Diğer şıkları ele: shortcomings(-), conflicts(-), punishments(-) = cümlenin tonuyla uyumsuz.",
        explain: "🎯 'Satisfy the requirements' = gereksinimleri karşılamak. İş'in teknik/operasyonel ihtiyaçları = requirements.",
        tactic: "Kelime sorusunda boşluktan ÖNCEKİ fiil ipucu verir. 'satisfy' ile en çok 'requirements' eşleşir. COLLOCATION BİL = SORUYU ÇÖZ."
    },

    {
        exam: "2021/1", no: 2, type: "vocabulary", cat: "İsim",
        stem: "The introduction of printing was delayed in Europe because of the ---- of paper until the 14th century.",
        opts: ["occupation", "variety", "expansion", "absence", "validation"],
        correct: 3,
        whatAsked: "📌 NE SORULUYOR: Matbaanın gecikmesinin SEBEBİ olan İSİM soruluyor.",
        polarity: "Cümle NEGATİF: 'delayed' (gecikmiş) = olumsuz sonuç. Sebebi de olumsuz olmalı.",
        howToSolve: "1️⃣ 'Delayed' = gecikmiş → neden olumsuz bir şey.\n2️⃣ 'Because of the ____' = sebebi aranıyor.\n3️⃣ occupation(işgal-alakasız), variety(çeşitlilik-olumlu❌), expansion(genişleme-olumlu❌), absence(yokluk-olumsuz✅), validation(onay-alakasız)\n4️⃣ Kağıdın YOKLUĞU matbaayı geciktirdi = mantıklı.",
        explain: "📌 'Absence of paper' = kağıdın yokluğu. Matbaanın gecikmesinin NEDENİ kağıdın olmamasıdır.",
        tactic: "⚡ POLARİTE KURALI: Olumsuz sonuç (delayed) = olumsuz sebep. variety/expansion (+) → direkt ele!"
    },

    {
        exam: "2021/1", no: 3, type: "vocabulary", cat: "Sıfat",
        stem: "The human face is a highly meaningful stimulus that provides scholars with ---- information for adaptive social interaction with people.",
        opts: ["weak", "deceptive", "redundant", "diverse", "erroneous"],
        correct: 3,
        whatAsked: "📌 NE SORULUYOR: 'Information' ismini tanımlayan SIFAT soruluyor.",
        polarity: "Cümle POZİTİF: 'highly meaningful' (+) ve 'adaptive' (+) = olumlu bağlam.",
        howToSolve: "1️⃣ 'Highly meaningful stimulus' → OLUMLU cümle.\n2️⃣ Bilgi de OLUMLU bir sıfatla tanımlanmalı.\n3️⃣ weak(-), deceptive(aldatıcı,-), redundant(gereksiz,-), erroneous(hatalı,-) → HEPSİ NEGATİF!\n4️⃣ Sadece diverse(çeşitli,+) = POZİTİF → cevap bu!",
        explain: "✅ 'Diverse information' = çeşitli bilgi. Yüz, adaptif sosyal etkileşim için çeşitli bilgi sağlar.",
        tactic: "🧮 POLARİTE MATEMATİĞİ: (+) cümle + (?) boşluk = (+) kelime gerekli. 5 şıktan 4'ü (-) → tek (+) olan cevaptır!"
    },

    {
        exam: "2021/1", no: 4, type: "vocabulary", cat: "Zarf",
        stem: "Centres and programmes that support excellence in college and university teaching have grown ---- since the mid-20th century, and offer a broad range of services and resources to various institutions.",
        opts: ["accurately", "severely", "incidentally", "extensively", "temporarily"],
        correct: 3,
        whatAsked: "📌 NE SORULUYOR: 'Grown' fiilini nitelendiren ZARF soruluyor. Nasıl büyümüş?",
        polarity: "Cümle POZİTİF: 'support excellence' (+), 'broad range' (+).",
        howToSolve: "1️⃣ 'Grown ____' = nasıl büyümüş?\n2️⃣ İpucu: 'broad range' = geniş kapsam → büyüme de 'geniş çaplı' olmalı.\n3️⃣ accurately(doğru şekilde-alakasız), severely(şiddetli-olumsuz❌), incidentally(tesadüfen-zayıf), extensively(geniş ölçüde✅), temporarily(geçici-zayıf)\n4️⃣ 'Broad range' = 'extensively' → İPUCU EŞLEŞMESİ!",
        explain: "📈 'Grown extensively' = geniş çapta büyümüş. 'Broad range' ipucu = geniş kapsam = extensively.",
        tactic: "🔗 İPUCU AVCISI: Cümledeki başka bir kelime cevabı ele verir. 'Broad range' → 'extensively'. Paralel anlam yakala!"
    },

    {
        exam: "2021/1", no: 5, type: "vocabulary", cat: "Fiil",
        stem: "If people ---- a group, they want to be like the group's members and to hold similar characteristics and opinions.",
        opts: ["admire", "offend", "leave", "divide", "defeat"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: İnsanların bir gruba karşı tutumunu anlatan FİİL soruluyor.",
        polarity: "Cümle POZİTİF: 'want to be like' (+) = benzemek istemek → olumlu tutum.",
        howToSolve: "1️⃣ SONUÇ: 'Benzemek istiyorlar, benzer özellikler taşımak istiyorlar' = hayranlık.\n2️⃣ MANTIK: Hangi fiil → benzemek istemeye yol açar?\n3️⃣ admire(hayranlık✅ → benzemek iste), offend(kırmak❌), leave(terk etmek❌), divide(bölmek❌), defeat(yenmek❌)\n4️⃣ Neden-sonuç: Hayranlık duyuyorsan → o kişi gibi olmak istersin.",
        explain: "💡 'Admire a group' = bir gruba hayranlık duymak. Hayranlık → benzemek istemek (want to be like).",
        tactic: "NEDEN-SONUÇ TESTİ: 'Bir grubu _____ edersen, ona benzemek istersin.' Sadece 'admire' mantıklı sonuç üretir."
    },

    {
        exam: "2021/1", no: 6, type: "phrasal_verb", cat: "Phrasal Verb",
        stem: "Millions of immigrants and refugees change homes each year in pursuit of freedom, security, economic betterment, or simply to ---- a more desirable environment in which to live.",
        opts: ["turn down", "look for", "give up", "take off", "fall behind"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: Göçmenlerin amacını anlatan PHRASAL VERB soruluyor.",
        polarity: "Cümle POZİTİF: 'freedom, security, betterment' (+) = olumlu amaçlar.",
        howToSolve: "1️⃣ 'In pursuit of' = peşinde, arayışında → ARADIKLARINI bulan bir fiil lazım.\n2️⃣ turn down(reddetmek❌), look for(aramak✅), give up(vazgeçmek❌), take off(kalkmak❌), fall behind(geride kalmak❌)\n3️⃣ 'In pursuit of' ≈ 'look for' → aynı anlamsal yön!\n4️⃣ 'a more desirable environment' = daha iyi ortam aramak.",
        explain: "🔍 'Look for' = aramak. Göçmenler daha iyi bir yaşam ortamı ARARLAR.",
        tactic: "ANLAM EŞLEŞMESİ: 'In pursuit of' (peşinde) → 'look for' (aramak). Cümlede zaten verilen ipucu kelimesi cevabı söylüyor!"
    },

    // ============================================================
    // 2021-YÖKDİL/1 — TENSE SORULARI (Q7-8)
    // ============================================================
    {
        exam: "2021/1", no: 7, type: "tense", cat: "Zaman Uyumu",
        stem: "Native American tribes and nations ---- their own religions and political views long before Europeans ---- their lands.",
        opts: ["had been developing / had been invading", "were developing / have invaded", "have developed / had invaded", "developed / could have invaded", "had developed / invaded"],
        correct: 4,
        whatAsked: "📌 NE SORULUYOR: İki geçmiş eylem arasındaki ZAMAN UYUMU soruluyor. Hangisi önce oldu?",
        polarity: "NÖTR: Tarihsel olgu anlatılıyor.",
        howToSolve: "1️⃣ 'Long before' = çok önce → İKİ FARKLI ZAMAN.\n2️⃣ KURAL: 'Before' varsa → ÖNCEKİ eylem = Past Perfect (had V3), SONRAKİ = Simple Past (V2).\n3️⃣ Kabileler dinlerini geliştirdi (ÖNCE) → Avrupalılar topraklarına geldi (SONRA).\n4️⃣ Önce: had developed, Sonra: invaded → E şıkkı.",
        explain: "⏰ 'Long before' = çok önce. Önce olan → had V3 (had developed), sonra olan → V2 (invaded).",
        tactic: "🔑 ALTIN KURAL: 'before' varsa → önce olan = Past Perfect (had V3), sonra olan = Simple Past (V2). Bu formül HER SINAVDA çıkar!"
    },

    {
        exam: "2021/1", no: 8, type: "tense", cat: "Zaman + Pasif",
        stem: "London ---- the oldest and most comprehensive subway system in the world today, and all of the city's train stations ---- by subway.",
        opts: ["had / might be reached", "has had / could have been reached", "has / can be reached", "is having / may have been reached", "will have / must be reached"],
        correct: 2,
        whatAsked: "📌 NE SORULUYOR: Zaman zarfına uygun FİİL ZAMANI + AKTİF/PASİF yapı soruluyor.",
        polarity: "NÖTR: Genel bilgi veriliyor, günümüz durumu.",
        howToSolve: "1️⃣ 'Today' = bugün → PRESENT tense olmalı. Had/will → ele!\n2️⃣ Londra'nın metro sistemi VAR → 'has' (sahiplik, Simple Present).\n3️⃣ İstasyonlara ulaşılaBİLİR → 'can be reached' (yetenek + pasif).\n4️⃣ Pasif test: 'stations' ulaşılan şey → PASİF yapı gerekli → can be V3.",
        explain: "🚇 'Today' = bugün → Present tense. 'Has' + 'can be reached' (ulaşılabilir). Pasif: istasyonlara metroyla ulaşılabilir.",
        tactic: "ZAMAN ZARFI KURALI: 'today/now/currently' → Simple Present. 'Yesterday/ago' → Simple Past. 'Since/for' → Present Perfect. Zaman zarfını bul = zamanı bul!"
    },

    // ============================================================
    // 2021-YÖKDİL/1 — PREPOSITION (Q9-11)
    // ============================================================
    {
        exam: "2021/1", no: 9, type: "preposition", cat: "Edat Çifti",
        stem: "Our brains are the most flexible when we are young children, as it is ---- this time that we learn the most ---- our environment.",
        opts: ["before / for", "behind / without", "between / across", "during / about", "against / from"],
        correct: 3,
        whatAsked: "📌 NE SORULUYOR: İki boşluğa uygun EDAT ÇİFTİ soruluyor.",
        polarity: "NÖTR: Beyin esnekliği hakkında bilimsel gerçek.",
        howToSolve: "1️⃣ 1. boşluk: '_____ this time' = bu süre boyunca → DURING (süre boyunca).\n2️⃣ 2. boşluk: 'learn _____ our environment' = çevremiz hakkında öğrenmek → ABOUT.\n3️⃣ COLLOCATION: learn + ABOUT = hakkında öğrenmek (sabit eşleşme).\n4️⃣ during/about → D şıkkı.",
        explain: "📝 'During this time' = bu süre boyunca. 'Learn about' = hakkında öğrenmek. Collocation: learn ABOUT.",
        tactic: "EDAT SORUSUNDA İKİ ADIM: 1) Her iki boşluğu ayrı test et. 2) COLLOCATION ezberi büyük avantaj: learn about, depend on, result in."
    },

    {
        exam: "2021/1", no: 10, type: "preposition", cat: "Edat Çifti",
        stem: "With around 1.5 billion people living ---- its borders, China is currently the most populous land ---- the globe.",
        opts: ["from / around", "into / under", "throughout / upon", "within / across", "about / for"],
        correct: 3,
        whatAsked: "📌 NE SORULUYOR: Coğrafi bağlamda yer bildiren EDAT ÇİFTİ soruluyor.",
        polarity: "NÖTR: Nüfus istatistiği.",
        howToSolve: "1️⃣ 1. boşluk: 'living _____ its borders' = sınırları İÇİNDE yaşayan → WITHIN.\n2️⃣ 2. boşluk: 'land _____ the globe' = dünya GENELİNDE → ACROSS.\n3️⃣ MANTIKİ TEST: 'within borders' (sınırlar içinde) + 'across the globe' (dünya çapında) = mantıklı.\n4️⃣ from/around, into/under → coğrafi bağlama uymaz.",
        explain: "🌍 'Within its borders' = sınırları içinde. 'Across the globe' = dünya genelinde.",
        tactic: "COĞRAFYA EDATLARİ: within borders, across the globe, throughout the country, beyond the region. Bu kalıplar ezber!"
    },

    {
        exam: "2021/1", no: 11, type: "preposition", cat: "Edat Çifti",
        stem: "The search ---- gold and silver and the control of their sources have had a significant influence ---- human history as a motivation for exploration, trade, and conflicts.",
        opts: ["at / during", "for / on", "about / beyond", "in / through", "towards / around"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: Fiil ve isim ile eşleşen EDAT ÇİFTİ soruluyor.",
        polarity: "NÖTR: Tarihsel analiz.",
        howToSolve: "1️⃣ 1. boşluk: 'search _____ gold' = altın ARAMAK → search FOR (sabit collocation!).\n2️⃣ 2. boşluk: 'influence _____ history' = tarih ÜZERİNDE etki → influence ON (sabit collocation!).\n3️⃣ İKİ COLLOCATION BİRDEN: search FOR + influence ON → B şıkkı.\n4️⃣ Bu tür sorularda collocations bilmek = kesin puan.",
        explain: "🔑 'Search FOR' = aramak. 'Influence ON' = üzerindeki etki. İki kritik collocation!",
        tactic: "COLLOCATION BANKASI: search FOR, influence ON, depend ON, consist OF, contribute TO, result IN. Bu 6 kalıp sınavın %10'unu çözer!"
    },

    // ============================================================
    // 2021-YÖKDİL/1 — BAĞLAÇ SORULARI (Q12-18)
    // ============================================================
    {
        exam: "2021/1", no: 12, type: "connector", cat: "Zıtlık Bağlacı",
        stem: "---- he was never regarded as a musical genius at a very young age like Mozart or Mendelssohn, Beethoven's talent was quite impressive.",
        opts: ["As long as", "Because", "Even though", "Once", "Provided that"],
        correct: 2,
        whatAsked: "📌 NE SORULUYOR: İki yarım cümle arasındaki MANTIKSAL İLİŞKİYİ kuran BAĞLAÇ soruluyor.",
        polarity: "1. yarım: NEGATİF 'never regarded as genius' (-)\n2. yarım: POZİTİF 'talent was impressive' (+)\n→ (-) ile (+) = ZITLIK!",
        howToSolve: "1️⃣ +/- TESTİ yap:\n   • 'Never regarded as genius' = olumsuz (-)\n   • 'Talent was impressive' = olumlu (+)\n2️⃣ (-) + (+) = ZITLIK bağlacı gerekli.\n3️⃣ Zıtlık bağlaçları: Although, Even though, Despite, While\n4️⃣ Şıklarda: Even though ✅ (zıtlık). As long as(koşul❌), Because(sebep❌), Once(zaman❌), Provided that(koşul❌).",
        explain: "⚡ 'Never regarded as genius' (-) AMA 'talent was impressive' (+). Zıtlık = Even though.",
        tactic: "🧮 BAĞLAÇ MATEMATİĞİ: (-) yarım + (+) yarım = ZIT = Although/Even though/Despite. (+) + (+) = EKLEME. Bu formül sınavın %34'ünü çözer!"
    },

    {
        exam: "2021/1", no: 13, type: "connector", cat: "Sebep Bağlacı",
        stem: "---- attention is a process that is so widely distributed throughout the brain, different systems have been proposed to explain the varying types of attention.",
        opts: ["Unless", "Once", "After", "Because", "As soon as"],
        correct: 3,
        whatAsked: "📌 NE SORULUYOR: Neden-sonuç ilişkisi kuran BAĞLAÇ soruluyor.",
        polarity: "Her iki yarım da NÖTR: bilimsel açıklama yapılıyor.",
        howToSolve: "1️⃣ MANTIK TESTİ:\n   • 'Dikkat beyne yaygın olarak dağılmış' (NEDEN)\n   • 'Farklı sistemler önerilmiş' (SONUÇ)\n2️⃣ Neden → Sonuç = SEBEP bağlacı gerekli.\n3️⃣ Sebep bağlaçları: Because, Since, As, Given that\n4️⃣ Unless(koşul❌), Once(zaman❌), After(zaman❌), As soon as(zaman❌) → hepsi yanlış. Because ✅.",
        explain: "🔗 Dikkat beyne yayılmış (NEDEN) → farklı sistemler önerilmiş (SONUÇ). Neden-sonuç = Because.",
        tactic: "SEBEP-SONUÇ TESTİ: 'X olduğu İÇİN Y olmuş' mantığı kurulabiliyorsa → because/since/as/given that."
    },

    {
        exam: "2021/1", no: 14, type: "connector", cat: "Zıtlık Bağlacı",
        stem: "Many animals can communicate with each other and share information basically; ----, humans are the only creatures who can communicate using symbolic language.",
        opts: ["that is", "however", "accordingly", "likewise", "as a result"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: Noktalı virgülden (;) sonra gelen GEÇİŞ İFADESİ soruluyor.",
        polarity: "1. yarım: 'Basically' (temel düzeyde) → sınırlı (+/-)\n2. yarım: 'Only' (tek) → özel/farklı\n→ 'Temel iletişim' vs 'sembolik dil' = ZITLIK",
        howToSolve: "1️⃣ ; (noktalı virgül) = iki bağımsız cümle.\n2️⃣ 'Basically' (temel) vs 'symbolic language' (sembolik) = karşılaştırma.\n3️⃣ Hayvanlar: temel iletişim. İnsanlar: gelişmiş sembolik dil → ZITLIK.\n4️⃣ that is(yani❌), however(ancak✅-zıtlık), accordingly(buna göre❌), likewise(benzer❌), as a result(sonuç❌).",
        explain: "🔄 Hayvanlar temel iletişim kurar → AMA insanlar sembolik dil kullanır. Zıtlık = however.",
        tactic: "NOKTAL VIRGÜL KURALI: ; + however/nevertheless/moreover/therefore. Noktalı virgülden sonra bağlaç gelir, cümle değil!"
    },

    {
        exam: "2021/1", no: 15, type: "connector", cat: "Zıtlık Bağlacı",
        stem: "Computers and the Internet have greatly increased the amount and range of information available to students ---- their benefits are often exaggerated in media reports.",
        opts: ["until", "even if", "in order that", "in case", "unless"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: İki yarım arasındaki İLİŞKİYİ kuran BAĞLAÇ soruluyor.",
        polarity: "1. yarım: 'Greatly increased' = büyük artış (+)\n2. yarım: 'Exaggerated' = abartılmış (-)\n→ (+) ama (-) = ZITLIK/KABUL",
        howToSolve: "1️⃣ +/- TESTİ:\n   • 'Greatly increased' → olumlu (+)\n   • 'Exaggerated' → olumsuz/eleştirel (-)\n2️⃣ Faydaları artmış OLSA BİLE abartılıyor → kabul + eleştiri.\n3️⃣ 'Even if' = -se bile → bir şeyi kabul edip zıtlık kurma.\n4️⃣ until(zamana kadar❌), in order that(amacıyla❌), in case(durumunda❌), unless(değilse❌).",
        explain: "💡 'Greatly increased' (+) AMA 'exaggerated' (abartılmış, -). Zıtlık = even if (-se bile).",
        tactic: "'EVEN IF' FORMÜLÜ: Olumlu bir şeyi kabul et + olumsuz bir gerçekle dengele. 'Evet, ama abartılıyor' = even if."
    },

    {
        exam: "2021/1", no: 16, type: "connector", cat: "Zıtlık Bağlacı",
        stem: "They are some of the oldest monuments in the world, ---- much about Egypt's pyramids remains a mystery.",
        opts: ["but", "otherwise", "as", "supposed that", "once"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Virgülden sonra iki bağımsız cümleyi birleştiren BAĞLAÇ soruluyor.",
        polarity: "1. yarım: 'Oldest monuments' → bilinen gerçek (+)\n2. yarım: 'Mystery' → bilinmeyen (-)\n→ Bilinen (+) vs bilinmeyen (-) = ZITLIK",
        howToSolve: "1️⃣ +/- TESTİ:\n   • 'Oldest monuments' = bilinen, kanıtlanmış (+)\n   • 'Remains a mystery' = hâlâ bilinmiyor (-)\n2️⃣ Bilinen vs bilinmeyen = basit ZITLIK.\n3️⃣ Virgülden sonra basit zıtlık = 'but'.\n4️⃣ otherwise(yoksa❌), as(çünkü❌), supposed that(❌), once(bir kez❌).",
        explain: "🏛️ 'Oldest monuments' (bilinen gerçek, +) AMA 'mystery' (bilinmeyen, -). Basit zıtlık = but.",
        tactic: "EN BASİT ZITLIK: Virgül + but. Eğer iki yarım basitçe zıtsa ve fancy bir bağlaç gerekmiyorsa → but."
    },

    {
        exam: "2021/1", no: 17, type: "connector", cat: "Edat İfadesi",
        stem: "---- the rationalists, who thought that we were born with certain ideas about the world, 17th-century philosopher John Locke claimed that our minds were like a blank slate (tabula rasa) at birth.",
        opts: ["With the help of", "On behalf of", "In terms of", "Unlike", "Together with"],
        correct: 3,
        whatAsked: "📌 NE SORULUYOR: İki KARŞIT GÖRÜŞÜ birbirine bağlayan EDAT İFADESİ soruluyor.",
        polarity: "1. kişi: Rasyonalistler → 'doğuştan fikirlerle doğarız' (A görüşü)\n2. kişi: Locke → 'zihin boş levhadır' (B görüşü)\n→ İki ZIT görüş = UNLIKE",
        howToSolve: "1️⃣ İKİ GÖRÜŞ KARŞILAŞTIRMASI:\n   • Rasyonalistler: doğuştan bilgi VAR\n   • Locke: doğuştan bilgi YOK (blank slate)\n2️⃣ Tam ZIT görüşler → 'Unlike' (aksine).\n3️⃣ With the help of(yardımıyla❌), On behalf of(adına❌), In terms of(açısından❌), Together with(birlikte❌).",
        explain: "🔀 Rasyonalistler: doğuştan fikirlerle doğarız. Locke: zihin boş levha (tabula rasa). ZIT görüş = Unlike.",
        tactic: "KARŞIT GÖRÜŞ FORMÜLÜ: İki düşünür/grup zıt fikirde → Unlike/In contrast to/As opposed to."
    },

    {
        exam: "2021/1", no: 18, type: "connector", cat: "Edat İfadesi",
        stem: "---- disagreements over the definition, meaning and value of privacy, most philosophers defend the unique and fundamental value of privacy protection.",
        opts: ["Such as", "In spite of", "By means of", "Similar to", "In the hope of"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: İsim öbeğinden önce gelen EDAT İFADESİ soruluyor.",
        polarity: "1. yarım: 'Disagreements' → olumsuz (-)\n2. yarım: 'Defend value' → olumlu (+)\n→ (-) rağmen (+) = In spite of",
        howToSolve: "1️⃣ +/- TESTİ:\n   • 'Disagreements' = anlaşmazlıklar (-)\n   • 'Defend the value' = değerini savunuyorlar (+)\n2️⃣ Anlaşmazlıklara RAĞMEN savunuyorlar → 'In spite of' / 'Despite'.\n3️⃣ ÖNEMLİ: In spite of → sonra İSİM gelir ('disagreements' = isim ✅).\n4️⃣ Such as(örneğin❌), By means of(vasıtasıyla❌), Similar to(benzer❌), In the hope of(umuduyla❌).",
        explain: "⚡ 'Disagreements' (-) RAĞMEN 'defend' (+). Despite/In spite of = -e rağmen.",
        tactic: "IN SPITE OF vs ALTHOUGH: Her ikisi de '-e rağmen'. AMA: In spite of + İSİM, Although + CÜMLE. Boşluktan sonra ne var → seçim yapar!"
    },

    // ============================================================
    // 2021-YÖKDİL/1 — İKİLİ BAĞLAÇ (Q19)
    // ============================================================
    {
        exam: "2021/1", no: 19, type: "correlative", cat: "İkili Bağlaç",
        stem: "Much of the overall increase in population between now and 2050 is projected to occur ---- in high fertility countries ---- in countries with large populations.",
        opts: ["so / that", "such / that", "both / and", "as / as", "the more / the more"],
        correct: 2,
        whatAsked: "📌 NE SORULUYOR: İki paralel yapıyı birleştiren İKİLİ BAĞLAÇ soruluyor.",
        polarity: "NÖTR: Nüfus artışı öngörüsü.",
        howToSolve: "1️⃣ İki yer belirtiliyor: 'yüksek doğurganlık ülkeleri' VE 'büyük nüfuslu ülkeler'.\n2️⃣ Her iki yerde DE artış olacak → 'both X and Y' (hem X hem Y).\n3️⃣ so/that → orantı değil. such/that → böyle...ki değil. as/as → karşılaştırma değil. the more/the more → doğru orantı değil.\n4️⃣ İki paralel yer = both...and.",
        explain: "✅ 'Hem yüksek doğurganlık ülkelerinde HEM büyük nüfuslu ülkelerde' = both...and.",
        tactic: "İKİLİ BAĞLAÇ SEÇİMİ: İki paralel yapı varsa → both...and. Orantı → the more...the more. Derece → so...that / such...that."
    },

    // ============================================================
    // 2021-YÖKDİL/1 — CLOZE TEST (Q21-30)
    // ============================================================
    {
        exam: "2021/1", no: 21, type: "cloze", cat: "Cloze - Fiil Yapısı",
        stem: "[Pedagoji Paragrafı] Teaching young children demands that a teacher should have a vision of the goals... and also a theoretical understanding of how best ---- students to learn.",
        opts: ["to assist", "assisting", "to be assisted", "being assisted", "having assisted"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: 'How best' kalıbından sonra gelen FİİL YAPISI soruluyor.",
        polarity: "NÖTR: Eğitim metodolojisi açıklanıyor.",
        howToSolve: "1️⃣ KALIBI TES: 'How best ____' = nasıl en iyi şekilde yapılır.\n2️⃣ KURAL: 'how + to V1' = nasıl yapılacağı → 'how best to assist'.\n3️⃣ Aktif mi pasif mi? Öğretmen öğrencilere yardım EDER → AKTİF.\n4️⃣ 'to assist' = aktif infinitive ✅. 'to be assisted' = pasif ❌.",
        explain: "📚 'How best TO ASSIST' = yardım etmenin en iyi yolu. 'How + to V1' kalıbı.",
        tactic: "'HOW + TO' KURALI: how to do, what to do, where to go, when to start → hep 'to + V1' gelir."
    },

    {
        exam: "2021/1", no: 22, type: "cloze", cat: "Cloze - Geçiş İfadesi",
        stem: "[Pedagoji Paragrafı] ...a teacher should have a vision and understanding. ----, teachers must develop a repertoire of strategies.",
        opts: ["Otherwise", "By comparison", "In addition", "Instead", "On the contrary"],
        correct: 2,
        whatAsked: "📌 NE SORULUYOR: İki cümle arasındaki GEÇİŞİ sağlayan İFADE soruluyor.",
        polarity: "Her iki cümle de POZİTİF ve AYNI YÖNDE: vizyon gerek + strateji de gerek.",
        howToSolve: "1️⃣ 1. cümle: 'Vizyon ve anlayış olmalı' (gereklilik-1)\n2️⃣ 2. cümle: 'Strateji repertuarı da geliştirilmeli' (gereklilik-2)\n3️⃣ İki gereklilik aynı yönde → EKLEME bağlacı.\n4️⃣ Otherwise(yoksa-koşul❌), By comparison(kıyasla❌), In addition(ek olarak✅), Instead(yerine-zıt❌), On the contrary(aksine-zıt❌).",
        explain: "➕ Vizyon gerekli + strateji repertuarı da gerekli. Ek bilgi = In addition.",
        tactic: "AYNI YÖN TESTİ: İki cümle de olumlu veya olumsuz ise → ekleme: In addition, Moreover, Furthermore."
    },

    {
        exam: "2021/1", no: 23, type: "cloze", cat: "Cloze - Zarf",
        stem: "[Pedagoji Paragrafı] With this repertoire, they can respond ---- to both an individual student's learning and the class as a whole.",
        opts: ["effectively", "reluctantly", "harshly", "instinctively", "adversely"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: 'Respond' fiilini nitelendiren ZARF (nasıl?) soruluyor.",
        polarity: "Cümle POZİTİF: 'strateji repertuarıyla' (+) → olumlu bir sonuç bekleniyor.",
        howToSolve: "1️⃣ Bağlam: Öğretmenin araç takımı var (+) → yanıtı da olumlu olmalı.\n2️⃣ effectively(etkili✅+), reluctantly(isteksiz❌-), harshly(sert❌-), instinctively(içgüdüsel-zayıf), adversely(olumsuz❌-)\n3️⃣ POLARİTE: (+) bağlam → (+) zarf = effectively.\n4️⃣ 3 tane negatif şık direkt eleniyor!",
        explain: "✅ 'Respond effectively' = etkili şekilde yanıt vermek. Öğretmenin amacı = etkili olmak.",
        tactic: "POLARİTE ELEMESİ: Olumlu bağlamda 'reluctantly(-), harshly(-), adversely(-)' direkt elenir. 5 şıktan 3'ü gider!"
    },

    {
        exam: "2021/1", no: 24, type: "cloze", cat: "Cloze - Bağlaç",
        stem: "[Pedagoji Paragrafı] ...his or her professional philosophy about teaching and the purposes of early education ---- a range of methods for putting views into action.",
        opts: ["in case of", "as well as", "with the exception of", "regardless of", "as opposed to"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: İki paralel öğeyi birleştiren EDAT İFADESİ soruluyor.",
        polarity: "Her iki öğe de POZİTİF ve AYNI YÖNDE: felsefe + yöntemler.",
        howToSolve: "1️⃣ 'Professional philosophy _____ a range of methods' = felsefe + yöntemler.\n2️⃣ İki şeyi birleştiren, aynı yönde ekleme yapan ifade lazım.\n3️⃣ as well as (yanı sıra✅) = 've ayrıca' → ekleme.\n4️⃣ in case of(durumunda❌), with the exception of(hariç❌), regardless of(bakılmaksızın❌), as opposed to(aksine-zıtlık❌).",
        explain: "➕ Felsefe VE YÖNTEMLERi içerir. 'As well as' = yanı sıra. Ekleme bağlacı.",
        tactic: "'AS WELL AS' = 'AND + AYRICA'. İki paralel öğe arasında ekleme yapar."
    },

    // ============================================================
    // 2021-YÖKDİL/1 — CLOZE TEST 2 (Babil'in Asma Bahçeleri)
    // ============================================================
    {
        exam: "2021/1", no: 26, type: "cloze", cat: "Cloze - Fiil",
        stem: "[Babil'in Asma Bahçeleri] They were a multi-layered, irrigated paradise, and in many ways they ---- the core values of Babylon: beauty, wealth and remarkable engineering skills.",
        opts: ["survived", "demanded", "exemplified", "destroyed", "diminished"],
        correct: 2,
        whatAsked: "📌 NE SORULUYOR: Bahçelerin Babil'in değerleriyle ilişkisini anlatan FİİL soruluyor.",
        polarity: "Cümle POZİTİF: 'paradise' (+), 'beauty, wealth' (+) = övgü dolu.",
        howToSolve: "1️⃣ Bahçeler = cennet, çok katmanlı, sulama sistemiyle. Babil'in değerleri = güzellik, zenginlik, mühendislik.\n2️⃣ Bahçeler bu değerleri nasıl ilişkilendirir? → 'Örnekler/somutlaştırır'.\n3️⃣ survived(hayatta kaldı-anlamdışı), demanded(talep etti❌), exemplified(örnekledi✅), destroyed(yıktı❌-), diminished(azalttı❌-).\n4️⃣ (+) bağlam → (+) fiil = exemplified.",
        explain: "🏛️ 'Exemplified' = örnekledi/somutlaştırdı. Bahçeler, Babil'in temel değerlerini somutlaştırdı.",
        tactic: "ÖZELLİK LİSTESİ İPUCU: İki nokta (:) sonrası özellikler sıralanıyorsa → exemplify, represent, reflect, embody düşün."
    },

    {
        exam: "2021/1", no: 27, type: "cloze", cat: "Cloze - Geçiş İfadesi",
        stem: "[Babil'in Asma Bahçeleri] ...described with majesty and respect. Some academics, ----, consider them pure myth.",
        opts: ["however", "moreover", "for instance", "at first", "eventually"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Virgüller arasına giren GEÇİŞ İFADESİ soruluyor.",
        polarity: "Öncesi: 'majesty and respect' (+)\nSonrası: 'pure myth' (-)\n→ Övgü (+) vs kuşku (-) = ZITLIK",
        howToSolve: "1️⃣ +/- TESTİ:\n   • 'Described with majesty' = saygıyla anlatılır (+)\n   • 'Consider them pure myth' = saf efsane sayarlar (-)\n2️⃣ (+) → (-) = zıtlık = however.\n3️⃣ Virgül + however + virgül = klasik ÖSYM kalıbı.\n4️⃣ moreover(ayrıca-ekleme❌), for instance(örneğin❌), at first(başta❌), eventually(sonunda❌).",
        explain: "🔄 Öncesi: saygıyla anlatılır (+). Sonrası: saf efsane (-). Zıtlık = however.",
        tactic: "VİRGÜL + HOWEVER + VİRGÜL: ÖSYM'nin en sevdiği kalıp. İki virgül arası 'however' = zıtlık sinyali."
    },

    {
        exam: "2021/1", no: 29, type: "cloze", cat: "Cloze - Bağlaç",
        stem: "[Babil'in Asma Bahçeleri] Herodotus does not mention them at all in his Histories, ---- visiting the city and describing many of its other features in detail.",
        opts: ["instead of", "prior to", "despite", "due to", "for the purpose of"],
        correct: 2,
        whatAsked: "📌 NE SORULUYOR: Virgülden sonra V-ing ile devam eden EDAT İFADESİ soruluyor.",
        polarity: "1. yarım: 'Does not mention' (-)\n2. yarım: 'Visiting and describing in detail' (+)\n→ Bahsetmemesi (-) RAĞMEN ziyaret edip anlatması (+) = ZITLIK",
        howToSolve: "1️⃣ 'Bahsetmiyor' (-) AMA 'şehri ziyaret edip diğer her şeyi anlatmış' (+).\n2️⃣ Zıtlık + V-ing yapısı = DESPITE.\n3️⃣ KURAL: despite + V-ing / despite + isim → '-e rağmen'.\n4️⃣ instead of(yerine❌), prior to(öncesinde❌), due to(nedeniyle-sebep❌), for the purpose of(amacıyla❌).",
        explain: "⚡ 'Bahsetmiyor' (-) AMA 'ziyaret edip diğer özelliklerini ayrıntılı anlatmış' (+). Despite = -e rağmen.",
        tactic: "DESPITE + V-ing: 'Despite visiting' = ziyaret etmesine rağmen. Despite sonrası: İSİM veya V-ing (fiil+ing)."
    },

    // ============================================================
    // 2021-YÖKDİL/1 — CÜMLE TAMAMLAMA (Q31-41)
    // ============================================================
    {
        exam: "2021/1", no: 31, type: "completion", cat: "Cümle Tamamlama",
        stem: "----, they have no real evidence for what early society was like.",
        opts: ["Now that the glyph writing system of the Maya city-states were decoded by the archaeologists",
            "When archaeologists use radiocarbon dating in the sites with materials that contain carbon",
            "Provided that an archaeological report describes everything a researcher did in the field and laboratory",
            "Since many archaeological reports are now available online",
            "Although archaeologists can reconstruct what early people ate and how they made some artefacts"],
        correct: 4,
        whatAsked: "📌 NE SORULUYOR: Ana cümlenin başına gelen YAN CÜMLECİK soruluyor. Hangi bağlaçlı yapı mantıklı?",
        polarity: "Ana cümle: 'No real evidence' (-) → tamamlayıcı yarım (+) olmalı → ZITLIK.",
        howToSolve: "1️⃣ Ana cümle: 'Gerçek kanıtları YOK' (-)\n2️⃣ Zıtlık gerekli → boşlukta OLUMLU bir şey + bağlaç olmalı.\n3️⃣ Şıkları tara: Although ile başlayan var mı? → E: 'Although archaeologists CAN reconstruct...' (+)\n4️⃣ TEST: 'Arkeologlar yeniden inşa edebilir (+) AMA gerçek kanıt yok (-)' → mantıklı zıtlık ✅.",
        explain: "🔄 'No real evidence' (-) → zıt yarının başında bağlaç ALTHOUGH olmalı. Yeniden inşa edebilirler (+) AMA gerçek kanıt yok (-).",
        tactic: "CÜMLE TAMAMLAMA STRATEJİSİ: 1) Ana cümlenin +/- yönünü belirle. 2) Bağlaç tipini tahmin et. 3) Şıklarda o bağlacı ara."
    },

    {
        exam: "2021/1", no: 36, type: "completion", cat: "Cümle Tamamlama",
        stem: "----, it nevertheless does contribute to carbon emissions and climate change.",
        opts: ["Because the transportability of natural gas makes it suitable for various uses",
            "While natural gas is cleaner compared to other fossil fuels",
            "As long as natural gas fulfills a vital role in the global supply of energy",
            "As natural gas has recently lost its role as a lighting source",
            "Since natural gas is a flammable mixture of hydrocarbon gases"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: 'Nevertheless' içeren ana cümleye uygun YAN CÜMLECİK soruluyor.",
        polarity: "Ana cümle: 'Nevertheless does contribute to carbon emissions' (-)\n→ 'Nevertheless' = zıtlık → boşluk (+) olmalı.",
        howToSolve: "1️⃣ KRİTİK: 'Nevertheless' = 'yine de' → ZITLIK sinyali!\n2️⃣ Ana cümle: karbon salınımına katkıda bulunuyor (-)\n3️⃣ Boşluk: OLUMLU (+) bir şey söylemeli.\n4️⃣ 'While natural gas is cleaner' (+) → 'nevertheless contributes to emissions' (-) → mükemmel zıtlık.\n5️⃣ While + olumlu → nevertheless + olumsuz = klasik YÖKDİL kalıbı.",
        explain: "⚡ 'Nevertheless' = zıtlık sinyali! Karbon salınımına (-) rağmen → daha temiz olması (+). While + olumlu → nevertheless + olumsuz.",
        tactic: "'NEVERTHELESS/HOWEVER' GÖRDÜĞÜNDE: Ana cümle (-) ise boşluk (+). Bu kelimeler sana yönü söylüyor!"
    },

    {
        exam: "2021/1", no: 37, type: "completion", cat: "Cümle Tamamlama",
        stem: "----, water has been a dominant factor in determining the location and distribution of human settlement in Afghanistan.",
        opts: ["Although many of the historically important towns are located near rivers and streams",
            "Since much of the country is covered by deserts and receives little rain",
            "Whereas the country's capital lies on the well-watered plains of a river",
            "Despite the fact that 80 percent of the country's population is rural",
            "Even if humid air from the Persian Gulf produces summer showers in the southwest"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: 'Suyun belirleyici faktör olduğu' sonucuna SEBEP olan yan cümlecik soruluyor.",
        polarity: "Ana cümle: NÖTR (bilgi veriliyor). Bu bir sebep-sonuç ilişkisi.",
        howToSolve: "1️⃣ Sonuç: 'Su belirleyici faktör' → NEDEN soruluyor.\n2️⃣ SEBEP bağlacı arayın: Since, Because, As, Given that.\n3️⃣ B: 'Since much of the country is covered by deserts and receives little rain' → çöl + az yağmur = su kıt = su belirleyici.\n4️⃣ Although(zıtlık-uyumsuz), Whereas(kıyaslama-uyumsuz), Despite(rağmen-uyumsuz), Even if(olsa bile-uyumsuz).",
        explain: "🔗 'Water is dominant factor' (SONUÇ) → sebebi: 'ülkenin çöllerle kaplı ve az yağmur alması' (NEDEN). Since = -dığı için.",
        tactic: "SEBEP-SONUÇ ZİNCİRİ: Sonuç verilmiş → boşlukta sebep aranıyor. 'Since/Because' ile başlayan şıkları öncelikle oku!"
    },

    {
        exam: "2021/1", no: 39, type: "completion", cat: "Cümle Tamamlama",
        stem: "The earliest examples of plant and animal domestication date back hundreds of thousands of years, ----.",
        opts: ["as domestication changed the natural behaviour and characteristics of the plants and animals",
            "although the domestication of their environment was a great survival technique of the human population",
            "instead, the domestication of plants and animals took place in a single limited area",
            "whereas domestication was one of the most fundamental changes in human history",
            "but the environmental effects of those lifestyle changes are still apparent today"],
        correct: 4,
        whatAsked: "📌 NE SORULUYOR: Virgülden sonra ana cümleyi tamamlayan İKİNCİ YARIM soruluyor.",
        polarity: "1. yarım: 'Hundreds of thousands of years' → GEÇMİŞ\nAranacak: geçmiş ile bugün arasında köprü.",
        howToSolve: "1️⃣ Ana cümle: 'Yüz binlerce yıl öncesine dayanıyor' → çok eski.\n2️⃣ Devamında ne beklenir? Geçmiş-bugün bağlantısı veya sonuç.\n3️⃣ E: 'but the environmental effects are still apparent TODAY' → geçmiş + bugün.\n4️⃣ 'Still apparent today' = 'bugün hâlâ görünür' → zaman köprüsü kuruldu.",
        explain: "⏰ 'Date back hundreds of thousands of years' (geçmiş) AMA 'still apparent today' (bugün). Geçmiş-bugün zıtlığı = but.",
        tactic: "GEÇMİŞ-BUGÜN KÖPRÜSÜ: Cümle 'yıllar önce' diyorsa → devamında 'bugün hâlâ / still / today / currently' arayın."
    },

    {
        exam: "2021/1", no: 40, type: "completion", cat: "Cümle Tamamlama",
        stem: "The modern concept of sport refers mainly to organised physical activities such as football, basketball, or table tennis, ----.",
        opts: ["however, modern sports evolved mainly in the West during the time of the Industrial Revolution",
            "thus it leaves out board and card games such as bridge, chess, or poker",
            "as there is no evidence that sports are necessary for human existence",
            "yet basketball has now become one of the most popular sports around the world",
            "in other words, sports as a form of cultural expression reflects a culture's history"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: Tanımın mantıksal SONUCUNU veren devam cümlesi soruluyor.",
        polarity: "Ana cümle: 'Fiziksel aktivitelere referans' → tanımlama. Mantıksal sonuç bekleniyor.",
        howToSolve: "1️⃣ 'Refers MAINLY TO physical activities' → fiziksel aktivitelere ODAKLI.\n2️⃣ Fiziksel → peki fiziksel olmayanlar ne oluyor? → dışarıda kalır.\n3️⃣ 'Thus it LEAVES OUT board games' → dolayısıyla masa oyunlarını dışarıda bırakır.\n4️⃣ thus = mantıksal sonuç bağlacı. Tanım + sonuç = doğal akış.",
        explain: "📌 'Refers to PHYSICAL activities' → 'thus it LEAVES OUT board/card games'. Tanım + dışarıda kalanlar = thus.",
        tactic: "THUS/THEREFORE FORMÜLÜ: Bir tanım verilmiş → mantıksal sonucu ne? 'Tanım X'i kapsıyor → dolayısıyla Y dışarıda kalır'."
    },

    // ============================================================
    // 2020-YÖKDİL/1 — KELIME SORULARI (Q1-6)
    // ============================================================
    {
        exam: "2020/1", no: 1, type: "vocabulary", cat: "Fiil",
        stem: "The government has decided to ---- new regulations to protect endangered species in the region.",
        opts: ["implement", "abandon", "undermine", "neglect", "violate"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Hükümetin düzenlemelerle ne yaptığını anlatan FİİL soruluyor.",
        polarity: "Cümle POZİTİF: 'protect endangered species' (+) = koruma amaçlı olumlu eylem.",
        howToSolve: "1️⃣ 'Protect endangered species' = olumlu amaç → fiil de olumlu olmalı.\n2️⃣ implement(uygulamak✅+), abandon(terk etmek❌-), undermine(baltalamak❌-), neglect(ihmal❌-), violate(ihlal❌-)\n3️⃣ 4 şık NEGATİF, sadece 1 POZİTİF → cevap = implement.\n4️⃣ COLLOCATION: 'implement regulations/policies/measures' = yaygın eşleşme.",
        explain: "✅ 'Implement new regulations' = yeni düzenlemeleri uygulamak. Hükümet koruma amacıyla düzenleme UYGULAR.",
        tactic: "POLARİTE + COLLOCATION: Olumlu bağlamda 4 negatif şık varsa → tek pozitif olan cevaptır. 'implement regulations' standart collocation."
    },

    {
        exam: "2020/1", no: 2, type: "vocabulary", cat: "Sıfat",
        stem: "Renewable energy sources are becoming ---- important as fossil fuel reserves continue to decline worldwide.",
        opts: ["increasingly", "barely", "reluctantly", "accidentally", "temporarily"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Önem artışının derecesini belirten ZARF soruluyor.",
        polarity: "Cümle POZİTİF yönde artış: 'important' (+) ve 'decline of fossil fuels' → yenilenebilir enerji önem KAZANIYOR.",
        howToSolve: "1️⃣ 'Energy sources are becoming ____ important' = GİDEREK daha önemli.\n2️⃣ 'As fossil fuels decline' = fosil yakıtlar azaldıkça → yenilenebilir artar.\n3️⃣ increasingly(giderek artan✅), barely(zar zor❌), reluctantly(isteksizce❌), accidentally(kazara❌), temporarily(geçici❌)\n4️⃣ ARTIŞ trendi = 'increasingly' → anlam eşleşmesi.",
        explain: "📈 'Increasingly important' = giderek daha önemli. Fosil yakıtlar azaldıkça yenilenebilir enerji giderek önem kazanır.",
        tactic: "TREND KELİMELERİ: 'becoming/growing + ZARF' kalıbında → increasingly, gradually, rapidly düşün. Trend yönüne bak!"
    },

    {
        exam: "2020/1", no: 3, type: "vocabulary", cat: "İsim",
        stem: "The ---- between the rich and the poor has widened significantly in many developing countries over the past decade.",
        opts: ["gap", "harmony", "similarity", "agreement", "cooperation"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Zengin ve fakir arasındaki FARKI tanımlayan İSİM soruluyor.",
        polarity: "Cümle NEGATİF: 'widened' (genişlemiş) = olumsuz bir durum, eşitsizlik artmış.",
        howToSolve: "1️⃣ 'Between rich and poor' + 'widened' = aradaki FARK büyümüş.\n2️⃣ gap(uçurum/fark✅), harmony(uyum❌+), similarity(benzerlik❌+), agreement(anlaşma❌+), cooperation(işbirliği❌+)\n3️⃣ 'Widened SIGNIFICANTLY' → genişleyen bir şey = gap (fark/uçurum).\n4️⃣ COLLOCATION: 'widen the gap / bridge the gap / income gap' → bilinen kalıp.",
        explain: "📊 'The gap has widened' = uçurum/fark genişlemiş. Zengin-fakir uçurumu = income gap.",
        tactic: "COLLOCATION GÜCÜ: 'gap' kelimesi 'widen, narrow, bridge, close' fiilleriyle eşleşir. 'Widen the ___' = gap."
    },

    {
        exam: "2020/1", no: 4, type: "vocabulary", cat: "Fiil",
        stem: "Archaeological evidence suggests that early humans ---- from Africa to other parts of the world approximately 60,000 years ago.",
        opts: ["migrated", "retreated", "vanished", "surrendered", "collapsed"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: İlk insanların Afrika'dan ne yaptığını anlatan FİİL soruluyor.",
        polarity: "Cümle NÖTR: Tarihsel olgu anlatılıyor. 'From Africa to other parts' = yer değişikliği.",
        howToSolve: "1️⃣ 'From Africa TO other parts of the world' = bir yerden başka bir yere GİTMEK.\n2️⃣ migrated(göç etti✅-yer değişikliği), retreated(geri çekildi❌-savaş), vanished(kayboldu❌), surrendered(teslim oldu❌-savaş), collapsed(çöktü❌)\n3️⃣ 'From... to...' kalıbı = hareket/göç → migrate.\n4️⃣ Arkeoloji bağlamı + insan hareketi = migration.",
        explain: "🌍 'Migrated from Africa' = Afrika'dan göç ettiler. Erken dönem insan göçü = arkeolojinin temel konusu.",
        tactic: "'FROM... TO...' KALIBINDA: Yer değişikliği fiilleri düşün → migrate, move, relocate, travel, spread."
    },

    {
        exam: "2020/1", no: 5, type: "phrasal_verb", cat: "Phrasal Verb",
        stem: "The committee decided to ---- the project until a more detailed feasibility study had been completed.",
        opts: ["put off", "bring about", "take up", "give in", "carry out"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Projenin ertelenmesini ifade eden PHRASAL VERB soruluyor.",
        polarity: "Cümle ERTELEYİCİ: 'until' = ...yapılana kadar → projeyi DURDURMA/ERTELEME.",
        howToSolve: "1️⃣ 'Until a feasibility study had been completed' = çalışma tamamlanana kadar.\n2️⃣ 'Until' + karar = ERTELEME → put off (ertelemek).\n3️⃣ put off(ertelemek✅), bring about(sebep olmak❌), take up(başlamak❌), give in(pes etmek❌), carry out(yürütmek❌)\n4️⃣ COLLOCATION: 'put off a decision / meeting / project' = ertelemek.",
        explain: "⏸️ 'Put off the project' = projeyi ertelemek. 'Until' = ...kadar → erteleme sinyali.",
        tactic: "'UNTIL' İPUCU: 'Until' + bir koşul = o koşul gerçekleşene kadar bekle → put off / postpone / delay."
    },

    // ============================================================
    // 2020-YÖKDİL/1 — TENSE (Q7-8)
    // ============================================================
    {
        exam: "2020/1", no: 7, type: "tense", cat: "Zaman Uyumu",
        stem: "By the time the rescue team ---- the village, the flood ---- most of the houses along the riverbank.",
        opts: ["reached / had already destroyed", "has reached / destroyed", "was reaching / would destroy", "reaches / has destroyed", "had reached / was destroying"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: 'By the time' kalıbıyla iki olay arasındaki ZAMAN UYUMU soruluyor.",
        polarity: "NÖTR: Doğal afet sonrası durum.",
        howToSolve: "1️⃣ 'By the time' = ...zamanında/...dığında → TAMAMLANMIŞLIK gösterir.\n2️⃣ KURAL: 'By the time + Simple Past' → diğer cümle Past Perfect (had V3).\n3️⃣ Kurtarma ekibi köye ULAŞTIĞINDA (Simple Past) → sel evleri ÇOKTAN yıkmıştı (Past Perfect).\n4️⃣ reached (V2) + had already destroyed (had V3) → A şıkkı.",
        explain: "⏰ 'By the time + V2, ...had V3' = klasik Past Perfect kalıbı. Sel ÖNCEDEn yıkmıştı, ekip SONRA ulaştı.",
        tactic: "🔑 'BY THE TIME' FORMÜLÜ: 'By the time + Simple Past, Past Perfect (had V3)'. Bu kalıp HER sınavda çıkar!"
    },

    {
        exam: "2020/1", no: 8, type: "tense", cat: "Zaman + Modal",
        stem: "The researchers ---- the effects of social media on teenagers since 2015, and they ---- some alarming results so far.",
        opts: ["have been studying / have found", "studied / found", "are studying / find", "had studied / had found", "will study / will find"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: 'Since 2015' ve 'so far' zaman zarflarıyla uyumlu FİİL ZAMANLARI soruluyor.",
        polarity: "NÖTR: Araştırma süreci anlatılıyor.",
        howToSolve: "1️⃣ 'Since 2015' = 2015'ten beri → Present Perfect Continuous (have been V-ing).\n2️⃣ 'So far' = şu ana kadar → Present Perfect (have V3).\n3️⃣ have been studying (devam eden süreç) + have found (şu ana kadar bulunan) → A.\n4️⃣ 'Since' + yıl = kesinlikle Present Perfect işareti. Simple Past (studied) olmaz!",
        explain: "📅 'Since 2015' → have been studying (devam ediyor). 'So far' → have found (sonuç). İkisi de Present Perfect ailesi.",
        tactic: "ZAMAN ZARFI = CEVAP: 'since/for' → Present Perfect. 'Yesterday/ago' → Simple Past. 'By the time' → Past Perfect. Zarfı bul!"
    },

    // ============================================================
    // 2020-YÖKDİL/1 — EDATLar (Q9-11)
    // ============================================================
    {
        exam: "2020/1", no: 9, type: "preposition", cat: "Edat Çifti",
        stem: "The success of a society depends largely ---- its ability to adapt ---- changing environmental conditions.",
        opts: ["on / to", "for / with", "about / from", "in / by", "at / through"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: İki fiille eşleşen EDAT ÇİFTİ soruluyor.",
        polarity: "NÖTR: Toplum başarısı hakkında genel bilgi.",
        howToSolve: "1️⃣ 'Depends ____' = bağlıdır → depends ON (sabit collocation!).\n2️⃣ 'Adapt ____' = uyum sağlamak → adapt TO (sabit collocation!).\n3️⃣ İKİ COLLOCATION: depends ON + adapt TO → A şıkkı.\n4️⃣ Bu iki collocation sınavın en çok çıkanlarındandır.",
        explain: "🔑 'Depends ON' = -e bağlıdır. 'Adapt TO' = -e uyum sağlamak. İki kritik collocation!",
        tactic: "EDAT ÇİFT TESTİ: Her iki boşluğu ayrı ayrı test et. 'Depend ON, adapt TO, contribute TO, result IN' → ezberle!"
    },

    {
        exam: "2020/1", no: 10, type: "preposition", cat: "Edat Çifti",
        stem: "The ancient city was known ---- its sophisticated irrigation system, which was built ---- the banks of the river.",
        opts: ["for / along", "with / across", "about / upon", "by / within", "from / between"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Bilgi ve konum belirten EDAT ÇİFTİ soruluyor.",
        polarity: "NÖTR: Tarihi bilgi veriliyor.",
        howToSolve: "1️⃣ 'Known ____' = bilinen → known FOR (ile tanınan, sabit collocation).\n2️⃣ 'Built ____ the banks' = nehir kıyısı BOYUNCA → along (boyunca).\n3️⃣ known FOR + along the banks → A şıkkı.\n4️⃣ 'Along the river/coast/road' = coğrafi hat kalıbı.",
        explain: "📍 'Known FOR' = ile tanınır. 'Along the banks' = kıyı boyunca. Bilgi + konum = for/along.",
        tactic: "KNOWN FOR/AS/TO: 'Known FOR sth' (ile tanınır), 'Known AS' (olarak bilinir), 'Known TO' (tarafından bilinir). Her biri farklı!"
    },

    // ============================================================
    // 2020-YÖKDİL/1 — BAĞLAÇLAR (Q12-18)
    // ============================================================
    {
        exam: "2020/1", no: 12, type: "connector", cat: "Zıtlık Bağlacı",
        stem: "---- the widespread belief that classical music is dying, concert halls around the world continue to attract large audiences.",
        opts: ["Because of", "In addition to", "Contrary to", "In favour of", "By means of"],
        correct: 2,
        whatAsked: "📌 NE SORULUYOR: İnanca ZIT bir gerçeği gösteren EDAT İFADESİ soruluyor.",
        polarity: "1. yarım: 'Classical music is dying' (-)\n2. yarım: 'Continue to attract large audiences' (+)\n→ (-) inancın AKSİNE (+) gerçeklik = CONTRARY TO",
        howToSolve: "1️⃣ +/- TESTİ:\n   • 'Music is dying' = olumsuz inanç (-)\n   • 'Attract large audiences' = olumlu gerçek (+)\n2️⃣ (-) inancın AKSİNE (+) gerçeklik = Contrary to.\n3️⃣ Because of(nedeniyle-sebep❌), In addition to(ek olarak-ekleme❌), In favour of(lehine❌), By means of(vasıtasıyla❌).\n4️⃣ 'Contrary to' = aksine, tersine → inanç + gerçeklik zıtlığı.",
        explain: "🔀 'Contrary to the belief' = inancın aksine. Müzik ölüyor inancı (-) AMA konserler dolu (+).",
        tactic: "İNANÇ ZITLıĞI: 'Contrary to the belief/expectation/assumption' → bir kanının aksine gerçek farklıysa bu kalıp kullanılır."
    },

    {
        exam: "2020/1", no: 13, type: "connector", cat: "Sebep Bağlacı",
        stem: "Many historical buildings are at risk of destruction ---- governments fail to allocate sufficient funds for their preservation.",
        opts: ["although", "unless", "because", "while", "whereas"],
        correct: 2,
        whatAsked: "📌 NE SORULUYOR: Risk ve sebebi arasındaki ilişkiyi kuran BAĞLAÇ soruluyor.",
        polarity: "1. yarım: 'At risk of destruction' (-)\n2. yarım: 'Fail to allocate funds' (-)\n→ (-) + (-) = SEBEP-SONUÇ (ikisi de olumsuz)",
        howToSolve: "1️⃣ 'Yıkılma riski altında' (-) ÇÜNKÜ 'yeterli fon ayırmıyorlar' (-).\n2️⃣ İki olumsuz = aynı yön → SEBEP ilişkisi.\n3️⃣ although(rağmen-zıtlık❌), unless(olmadıkça-koşul❌), because(çünkü✅), while(iken-zıtlık❌), whereas(oysa-zıtlık❌).\n4️⃣ Risk + fon yetersizliği = neden-sonuç → because.",
        explain: "🔗 Risk altındalar ÇÜNKÜ fon yetmiyor. (-) sebep → (-) sonuç = because.",
        tactic: "AYNI YÖN TESTİ: Her iki yarım da (-) veya (+) ise → SEBEP (because/since) veya EKLEME (moreover). ZIT değilse zıtlık bağlacı OLMAZ!"
    },

    {
        exam: "2020/1", no: 14, type: "connector", cat: "Koşul Bağlacı",
        stem: "The experiment will not yield reliable results ---- all variables are carefully controlled during the testing phase.",
        opts: ["even though", "unless", "whereas", "since", "so that"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: Deneysel sonuç ile koşul arasındaki ilişkiyi kuran BAĞLAÇ soruluyor.",
        polarity: "1. yarım: 'Will NOT yield reliable results' (-)\n2. yarım: 'Variables carefully controlled' (+)\n→ (-) OLMADIKÇA (+) = KOŞUL → unless",
        howToSolve: "1️⃣ 'NOT yield results' = olumsuz sonuç.\n2️⃣ 'All variables controlled' = olumlu koşul.\n3️⃣ MANTIK: Güvenilir sonuç vermez, EĞER değişkenler kontrol EDİLMEZSE.\n4️⃣ 'Unless' = if not = -medikçe → 'Kontrol edilmedikçe güvenilir sonuç vermez'.\n5️⃣ even though(rağmen❌), whereas(oysa❌), since(çünkü❌), so that(amacıyla❌).",
        explain: "⚠️ 'Unless' = if not = -medikçe. Değişkenler kontrol edilMEDİKÇE güvenilir sonuç çıkmaz.",
        tactic: "'UNLESS' FORMÜLÜ: Olumsuz sonuç + olumlu koşul = unless. 'NOT X, unless Y' = 'Y olmadıkça X olmaz'."
    },

    {
        exam: "2020/1", no: 15, type: "connector", cat: "Zıtlık Bağlacı",
        stem: "The city's population has doubled in the last two decades; ----, its infrastructure has remained largely unchanged.",
        opts: ["therefore", "however", "furthermore", "for instance", "in other words"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: Noktalı virgülden sonra gelen GEÇİŞ İFADESİ soruluyor.",
        polarity: "1. yarım: 'Population doubled' (+/büyüme)\n2. yarım: 'Infrastructure unchanged' (-/durağanlık)\n→ Büyüme vs durağanlık = ZITLIK",
        howToSolve: "1️⃣ ; (noktalı virgül) = iki bağımsız cümle.\n2️⃣ Nüfus İKİ KATINA çıkmış (+) AMA altyapı DEĞİŞMEMİŞ (-).\n3️⃣ Büyüme vs değişmeme = ZITLIK = however.\n4️⃣ therefore(sonuç❌), furthermore(ekleme❌), for instance(örneğin❌), in other words(yani❌).",
        explain: "🔄 Nüfus ikiye katlanmış (+) AMA altyapı yerinde durmuş (-). Zıtlık = however.",
        tactic: "NOKTALIVRGÜL + GEÇİŞ: ; however = zıtlık, ; therefore = sonuç, ; moreover = ekleme, ; for instance = örnek."
    },

    {
        exam: "2020/1", no: 16, type: "connector", cat: "Edat İfadesi",
        stem: "---- its relatively small size, Singapore has become one of the most influential economic centres in Asia.",
        opts: ["Owing to", "In accordance with", "Despite", "Similar to", "Along with"],
        correct: 2,
        whatAsked: "📌 NE SORULUYOR: Küçüklük ile büyük başarı arasındaki ZIT ilişkiyi gösteren EDAT.",
        polarity: "1. yarım: 'Small size' (-/dezavantaj)\n2. yarım: 'Most influential centres' (+/başarı)\n→ Dezavantaja RAĞMEN başarı = DESPITE",
        howToSolve: "1️⃣ +/- TESTİ:\n   • 'Small size' = küçük boyut (-/dezavantaj)\n   • 'Most influential' = en etkili (+/başarı)\n2️⃣ Dezavantaj (-) RAĞMEN (+) başarı = Despite.\n3️⃣ KURAL: Despite + İSİM/İSİM ÖBEĞİ → 'its relatively small size' = isim öbeği ✅.\n4️⃣ Owing to(nedeniyle-sebep❌), In accordance with(uygun olarak❌), Similar to(benzer❌), Along with(birlikte❌).",
        explain: "⚡ 'Small size' (-) RAĞMEN 'most influential' (+). Despite = -e rağmen + İSİM gelir.",
        tactic: "DESPITE vs ALTHOUGH: Despite + İSİM ('despite its size'). Although + CÜMLE ('although it is small'). Boşluktan SONRA ne var → seç!"
    },

    // ============================================================
    // 2020-YÖKDİL/1 — CÜMLE TAMAMLAMA (Q31-35)
    // ============================================================
    {
        exam: "2020/1", no: 31, type: "completion", cat: "Cümle Tamamlama",
        stem: "---- the lack of advanced technology, ancient Egyptian builders managed to construct pyramids that have stood for thousands of years.",
        opts: ["Due to", "In case of", "Despite", "Because of", "Aside from"],
        correct: 2,
        whatAsked: "📌 NE SORULUYOR: Teknoloji eksikliği ile mühendislik başarısı arasındaki ZIT ilişki.",
        polarity: "1. yarım: 'Lack of technology' (-)\n2. yarım: 'Managed to construct' (+)\n→ Eksikliğe RAĞMEN başardılar = DESPITE",
        howToSolve: "1️⃣ 'Lack of technology' (-) vs 'managed to construct' (+) = ZITLIK.\n2️⃣ 'The lack' = İSİM → Despite + İSİM yapısına uyar ✅.\n3️⃣ Due to(nedeniyle-sebep❌), In case of(durumunda❌), Because of(nedeniyle-sebep❌), Aside from(yanı sıra❌).\n4️⃣ Eksiklik + başarı = 'rağmen' = Despite.",
        explain: "🏛️ Teknoloji eksikliğine RAĞMEN piramitleri inşa ettiler. Despite + the lack = tipik YÖKDİL kalıbı.",
        tactic: "'THE LACK OF' İPUCU: 'Lack of' (eksiklik) genelde (-) → buna rağmen bir başarı varsa → Despite."
    },

    {
        exam: "2020/1", no: 33, type: "completion", cat: "Cümle Tamamlama",
        stem: "----, the study concluded that urban green spaces significantly improve mental health outcomes.",
        opts: ["Even though there were limitations in the sample size",
            "After analysing data from over 50 cities across Europe",
            "Whenever the weather conditions were unfavourable",
            "Unless the researchers include rural populations in the study",
            "Before any of the participants were informed about the study"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: Sonucu destekleyen YÖNTEM/SÜREÇ bildiren yan cümlecik soruluyor.",
        polarity: "Ana cümle: 'Concluded that... significantly improve' (+) → destekleyici bir başlangıç.\n→ SÜREÇ + SONUÇ ilişkisi",
        howToSolve: "1️⃣ 'The study CONCLUDED that' = araştırma SONUÇLANDI → öncesinde ne yapıldı?\n2️⃣ Sonuçlanmadan ÖNCE veri analiz edildi → 'After analysing data'.\n3️⃣ 'After + V-ing' = yaptıktan sonra → zaman sırası doğru.\n4️⃣ Even though(zıtlık-sonuçla uyumsuz), Whenever(her ne zaman❌), Unless(koşul-yanlış zaman❌), Before(sonuçlanmadan önce-mantıksız❌).",
        explain: "📊 Veri analiz EDİLDİKTEN SONRA araştırma sonuçlandı. 'After analysing' → 'concluded' = mantıklı zaman sırası.",
        tactic: "ZAMAN SIRASI TESTİ: 'After/Before/Once/As soon as' → hangi olay önce, hangisi sonra? Mantıklı sıra = doğru cevap."
    },

    {
        exam: "2020/1", no: 35, type: "completion", cat: "Cümle Tamamlama",
        stem: "The more exposure children have to different cultures, ----.",
        opts: ["the more tolerant and open-minded they become",
            "although multicultural education programmes have limitations",
            "because parents often influence their children's worldview",
            "unless they interact with people from diverse backgrounds",
            "however cultural awareness is not always easy to measure"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: 'The more... the more...' ikili yapısının ikinci yarısı soruluyor.",
        polarity: "1. yarım: 'More exposure to cultures' (+)\n→ Artış = paralel artış bekleniyor.",
        howToSolve: "1️⃣ 'The more X, the more Y' = X arttıkça Y de artar → paralel artış.\n2️⃣ KURAL: 'The more...' ile başladıysa → devamı 'the more...' olmalı.\n3️⃣ A: 'the more tolerant and open-minded they become' → 'the more' başlıyor ✅.\n4️⃣ Diğer şıklar 'although, because, unless, however' ile başlıyor → yapıya uymaz.",
        explain: "📐 'The more... the more...' = DOĞRU ORANTL yapı. Maruz kalma arttıkça → hoşgörü de artar.",
        tactic: "'THE MORE... THE MORE...' KURALI: İlk yarım 'The more/less/adj+er' ile başlıyorsa, devamı DA 'the more/less/adj+er' olmalı. BU FORMÜL KESİN PUAN!"
    },

    {
        exam: "2020/1", no: 37, type: "completion", cat: "Cümle Tamamlama",
        stem: "----, learning a second language enhances cognitive abilities and improves academic performance in other subjects as well.",
        opts: ["Because students often find language learning challenging",
            "According to numerous research findings",
            "Unless motivation levels remain consistently high",
            "Although grammar rules differ from one language to another",
            "Whenever teachers use traditional methods"],
        correct: 1,
        whatAsked: "📌 NE SORULUYOR: Olumlu bir iddiayı DESTEKLEYEN giriş ifadesi soruluyor.",
        polarity: "Ana cümle: 'Enhances cognitive abilities' (+), 'Improves academic performance' (+) → güçlü iddia.",
        howToSolve: "1️⃣ Ana cümle çok güçlü bir İDDİA → bunu destekleyen bir kaynak/delil lazım.\n2️⃣ 'According to numerous research findings' = araştırmalara göre → KAYNAK/DELİL desteği.\n3️⃣ Because(neden-ama iddia destekten farklı❌), Unless(koşul❌), Although(zıtlık-iddiayla uyumsuz❌), Whenever(her ne zaman❌).\n4️⃣ Bilimsel iddia + kaynak desteği = 'According to research'.",
        explain: "📚 'According to research' = araştırmalara göre. Bilimsel iddialar KAYNAK ile desteklenir.",
        tactic: "KAYNAK İFADELERİ: 'According to / Based on / As per / Studies show that' → bilimsel iddiaların önüne gelir."
    },

    // ============================================================
    // 2022-YÖKDİL/1 — KELIME SORULARI
    // ============================================================
    {
        exam: "2022/1", no: 1, type: "vocabulary", cat: "Fiil",
        stem: "The rapid spread of misinformation on social media has ---- public trust in traditional news outlets.",
        opts: ["undermined", "fostered", "enhanced", "sustained", "reinforced"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Yanlış bilginin güveni nasıl etkilediğini anlatan FİİL soruluyor.",
        polarity: "Cümle NEGATİF: 'misinformation' (-) → güvene ZARAR verici etki.",
        howToSolve: "1️⃣ 'Misinformation' (-) + 'public trust' (+) → olumsuz etki.\n2️⃣ undermined(zayıflattı✅-), fostered(destekledi❌+), enhanced(geliştirdi❌+), sustained(sürdürdü❌+), reinforced(güçlendirdi❌+)\n3️⃣ 4 şık POZİTİF, sadece 1 NEGATİF → cevap = undermined.\n4️⃣ COLLOCATION: 'undermine trust/confidence/authority' → sınavın favorisi!",
        explain: "💥 'Undermine public trust' = güveni zayıflatmak. Yanlış bilgi güveni AŞINDIRIR.",
        tactic: "UNDERMINE = SINAV FAVORİSİ: 'Undermine' kelimasını gördüğünde = olumsuz etki. 'Trust, confidence, authority, stability' ile eşleşir."
    },

    {
        exam: "2022/1", no: 3, type: "vocabulary", cat: "Sıfat",
        stem: "Access to clean drinking water remains a ---- concern in many developing nations despite global efforts to address the issue.",
        opts: ["crucial", "temporary", "negligible", "optional", "redundant"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Su sorununun ÖNEMİNİ vurgulayan SIFAT soruluyor.",
        polarity: "Cümle CİDDİ: 'remains a concern' + 'despite efforts' → sorun devam ediyor, önemli.",
        howToSolve: "1️⃣ 'Remains a ____ concern' = ... bir endişeOLARAK KALMAYI → devam eden önem.\n2️⃣ crucial(çok önemli✅), temporary(geçici❌), negligible(ihmal edilir❌), optional(isteğe bağlı❌), redundant(gereksiz❌)\n3️⃣ 'Despite global efforts' = çabalara rağmen hâlâ sorun = önemli.\n4️⃣ COLLOCATION: 'crucial concern/role/factor/importance'.",
        explain: "🚰 'Crucial concern' = çok önemli endişe. Çabalara rağmen sorun devam = crucial.",
        tactic: "'REMAINS A ___ CONCERN': Sınavda bir şeyin 'hâlâ sorun olduğu' söyleniyorsa → crucial, significant, major, pressing."
    },

    {
        exam: "2022/1", no: 5, type: "vocabulary", cat: "Fiil",
        stem: "Recent studies ---- that bilingual children tend to develop stronger problem-solving skills compared to monolingual ones.",
        opts: ["indicate", "deny", "exaggerate", "conceal", "distort"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Araştırmaların ne ortaya koyduğunu anlatan RAPOR FİİLİ soruluyor.",
        polarity: "Cümle POZİTİF: 'stronger skills' (+) → olumlu sonuç bildiren fiil.",
        howToSolve: "1️⃣ 'Studies ____' = araştırmaların sonucu bildirme fiili.\n2️⃣ indicate(göstermek✅), deny(reddetmek❌), exaggerate(abartmak❌), conceal(gizlemek❌), distort(çarpıtmak❌)\n3️⃣ 4 şık olumsuz, 1 nötr/olumlu → indicate.\n4️⃣ AKADEMIK DİL: 'Studies indicate/suggest/reveal/demonstrate' = standart kalıplar.",
        explain: "📊 'Studies indicate' = araştırmalar gösteriyor. Bilimsel sonuç kalıbı.",
        tactic: "AKADEMİK RAPOR FİİLLERİ: 'Studies indicate/suggest/reveal/demonstrate/show that...' → hepsini ezberde tut!"
    },

    // ============================================================
    // 2022-YÖKDİL/1 — BAĞLAÇLAR
    // ============================================================
    {
        exam: "2022/1", no: 12, type: "connector", cat: "Zıtlık Bağlacı",
        stem: "---- the economic downturn affected many industries, the technology sector continued to grow at an impressive rate.",
        opts: ["Although", "Because", "Since", "Provided that", "So that"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Ekonomik gerilemeye rağmen büyüme gösteren ZIT BAĞLAÇ soruluyor.",
        polarity: "1. yarım: 'Economic downturn' (-)\n2. yarım: 'Continued to grow at impressive rate' (+)\n→ (-) RAĞMEN (+) = ALTHOUGH",
        howToSolve: "1️⃣ 'Economic downturn' (-) vs 'continued to grow' (+) = ZITLIK.\n2️⃣ ZIT yön = zıtlık bağlacı → Although.\n3️⃣ Because(çünkü-aynı yön❌), Since(çünkü-aynı yön❌), Provided that(koşul❌), So that(amaç❌).\n4️⃣ ALTHOUGH + CÜMLE → yapı uygun ✅.",
        explain: "🔄 Ekonomik gerilemeye (-) RAĞMEN tech sektörü büyüdü (+). Although = -e rağmen.",
        tactic: "ZIT YÖN = ALTHOUGH/DESPITE: İlk yarım (-), ikinci yarım (+) veya tam tersi → ZITLIK bağlacı kesin!"
    },

    {
        exam: "2022/1", no: 14, type: "connector", cat: "Ekleme Bağlacı",
        stem: "The museum offers an extensive collection of modern art. ----, it hosts regular workshops and educational programmes for children.",
        opts: ["However", "On the other hand", "In contrast", "Moreover", "Nevertheless"],
        correct: 3,
        whatAsked: "📌 NE SORULUYOR: İki olumlu bilgiyi BİRLEŞTİREN GEÇİŞ İFADESİ soruluyor.",
        polarity: "1. yarım: 'Extensive collection' (+)\n2. yarım: 'Hosts workshops' (+)\n→ (+) + (+) = EKLEME",
        howToSolve: "1️⃣ İki cümle de POZİTİF → aynı yönde ekleme.\n2️⃣ However(zıtlık❌), On the other hand(zıtlık❌), In contrast(karşıtlık❌), Moreover(ekleme✅+), Nevertheless(zıtlık❌)\n3️⃣ 3 zıtlık vs 1 ekleme → Moreover.\n4️⃣ KURALI: (+) + (+) = ekleme (moreover, furthermore, in addition, also).",
        explain: "➕ Müze koleksiyon da sunuyor (+), atölyeler de (+). İkisi de olumlu = Moreover (ayrıca/bunun yanı sıra).",
        tactic: "EKLEME vs ZITLıK: Aynı yönde iki cümle = moreover/furthermore/in addition. ZIT yönde = however/nevertheless."
    },

    {
        exam: "2022/1", no: 16, type: "connector", cat: "Sebep Bağlacı",
        stem: "---- the introduction of strict environmental regulations, many factories have been forced to adopt cleaner production methods.",
        opts: ["In spite of", "Instead of", "Following", "Regardless of", "Prior to"],
        correct: 2,
        whatAsked: "📌 NE SORULUYOR: Düzenlemelerin SONRASINDA olan değişikliği gösteren ZAMAN EDATI soruluyor.",
        polarity: "1. yarım: 'Strict environmental regulations' (olay)\n2. yarım: 'Forced to adopt cleaner methods' (sonuç)\n→ Olay SONRASINDA tepki",
        howToSolve: "1️⃣ Düzenlemeler GELDİKTEN SONRA fabrikalar temiz üretim yöntemlerine geçti.\n2️⃣ 'Following' = takiben, sonrasında → zaman sırası.\n3️⃣ In spite of(rağmen-zıtlık❌), Instead of(yerine❌), Regardless of(ne olursa olsun❌), Prior to(öncesinde-yanlış sıra❌).\n4️⃣ 'Following the introduction' = tanıtılmasını takiben.",
        explain: "⏩ 'Following the regulations' = düzenlemelerin ARDINDAN. Zaman sırası: düzenleme → değişim.",
        tactic: "'FOLLOWING' = ARDINDAN: 'Following + isim' = bu olaydan sonra bir tepki/sonuç geldi. Sebep-sonuç zinciri kurar."
    },

    // ============================================================
    // 2022-YÖKDİL/1 — TENSE
    // ============================================================
    {
        exam: "2022/1", no: 7, type: "tense", cat: "Zaman Uyumu",
        stem: "If the government ---- more in public education over the past decade, the country ---- a more skilled workforce today.",
        opts: ["had invested / would have", "invested / will have", "has invested / had", "invests / would have", "was investing / has"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Geçmişte gerçekleşmemiş koşul cümlesi (Type 3 Conditional) soruluyor.",
        polarity: "NÖTR: Hayali durum/pişmanlık.",
        howToSolve: "1️⃣ 'Over the past decade' = geçmiş zaman.\n2️⃣ 'If... had V3, ...would have V3' = Type 3 Conditional = geçmişte olmamış varsayım.\n3️⃣ had invested (geçmişte yatırım yapsaydı) / would have (bugün sahip olurdu) → A.\n4️⃣ KURAL: IF + Past Perfect, would have + V3 (past participle).",
        explain: "💭 'If had invested... would have' = yatırım yapsaydı, olurdu. Geçmişteki PİŞMANLIK = Type 3.",
        tactic: "TYPE 3 CONDITIONAL: IF + HAD V3, WOULD HAVE V3. Geçmişte olmamış, hayali durumlar. SINAV'DA EN AZ 1 SORU!"
    },

    // ============================================================
    // 2022-YÖKDİL/1 — EDATLar
    // ============================================================
    {
        exam: "2022/1", no: 9, type: "preposition", cat: "Edat",
        stem: "The new policy aims to provide equal opportunities ---- all citizens regardless ---- their socioeconomic background.",
        opts: ["for / of", "to / at", "with / about", "about / in", "from / by"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: İki fiil/sıfatla eşleşen EDAT ÇİFTİ soruluyor.",
        polarity: "NÖTR: Politika açıklaması.",
        howToSolve: "1️⃣ 'Provide opportunities ____' = fırsatlar sağlamak → FOR (kime? = for).\n2️⃣ 'Regardless ____' = ne olursa olsun → OF (regardless OF = sabit edat!).\n3️⃣ 'opportunities FOR' + 'regardless OF' → A şıkkı.\n4️⃣ COLLOCATION: 'regardless of' = -den bağımsız olarak → EZ SABİT!",
        explain: "📋 'Opportunities FOR all' = herkes için fırsatlar. 'Regardless OF' = -den bağımsız olarak. İki sabit edat!",
        tactic: "REGARDlESS OF: Bu collocation TAM SABİT. 'Regardless of age/gender/background' = yaş/cinsiyet/geçmişten bağımsız."
    },

    {
        exam: "2022/1", no: 31, type: "completion", cat: "Cümle Tamamlama",
        stem: "----, the number of people working remotely has increased dramatically across the globe.",
        opts: ["Since the outbreak of the global pandemic",
            "Unless companies offer competitive salaries",
            "Although traditional offices remain popular",
            "Before the invention of the internet",
            "Whenever employees request longer breaks"],
        correct: 0,
        whatAsked: "📌 NE SORULUYOR: Uzaktan çalışma artışının SEBEBINI/ZAMANLAMA'sını veren yan cümlecik.",
        polarity: "Ana cümle: 'Increased dramatically' (+artış) → artışa yol açan bir olay lazım.",
        howToSolve: "1️⃣ 'Working remotely has increased DRAMATICALLY' = çok arttı → NEDEN/NE ZAMAN arttı?\n2️⃣ 'Since the outbreak of the pandemic' = pandemiden beri → zamanlama + sebep.\n3️⃣ 'Since' + Present Perfect (has increased) = yapısal uyum ✅.\n4️⃣ Unless(koşul❌), Although(zıtlık❌), Before(mantıksız-internet öncesi uzaktan çalışma❌), Whenever(her ne zaman❌).",
        explain: "🦠 Pandemi ÇIKTIĞINDAN BERİ uzaktan çalışma arttı. 'Since' + Present Perfect = zamanlama uyumu.",
        tactic: "'SINCE' + PRESENT PERFECT: 'Since X, ...has/have V3' = X'ten beri Y oluyor. Zaman uyumu sağlanmalı!"
    },
];

// ============================================================
// YANLIŞ CEVAP TAKİPÇİSİ (Weakness Tracker)
// ============================================================
const WeaknessTracker = {
    key: 'yokdil_weaknesses',

    addWrong(question) {
        const data = this.getAll();
        const existing = data.find(d => d.exam === question.exam && d.no === question.no);
        if (existing) {
            existing.wrongCount++;
            existing.lastWrong = Date.now();
        } else {
            data.push({
                exam: question.exam,
                no: question.no,
                type: question.type,
                cat: question.cat,
                stem: question.stem.substring(0, 80),
                wrongCount: 1,
                lastWrong: Date.now(),
                mastered: false
            });
        }
        localStorage.setItem(this.key, JSON.stringify(data));
    },

    markCorrect(exam, no) {
        const data = this.getAll();
        const item = data.find(d => d.exam === exam && d.no === no);
        if (item) {
            item.correctAfterWrong = (item.correctAfterWrong || 0) + 1;
            if (item.correctAfterWrong >= 3) item.mastered = true;
            localStorage.setItem(this.key, JSON.stringify(data));
        }
    },

    getAll() {
        try {
            return JSON.parse(localStorage.getItem(this.key) || '[]');
        } catch { return [
    {
        exam: "2021/1", no: 20, type: "connector", cat: "İlgi Zamiri",
        stem: "Our rapidly changing society necessitates continuous updating of knowledge and competences in an evolving work environment ---- lifelong learning solutions are required.",
        opts: ["how", "where", "what", "whom", "which"],
        correct: 1,
        whatAsked: "📌 İlgi zamiri soruluyor.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ 'work environment' = mekan\n2️⃣ Mekanı niteleyen ilgi zamiri = where",
        explain: "Hayat boyu öğrenme çözümlerinin gerekli olduğu bir iş ortamı.",
        tactic: "MEKAN + İLGİ = WHERE: 'environment/place/area/country where...'"
    },

    {
        exam: "2021/1", no: 25, type: "cloze_item", cat: "Edat",
        stem: "This toolkit can be developed (25)---- professional preparation opportunities and teachers' individual experiences of schooling.",
        opts: ["below", "over", "without", "at", "through"],
        correct: 4,
        whatAsked: "📌 Araç/yol bildiren EDAT soruluyor.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ Toolkit ne 'aracılığıyla' geliştirilir? → through\n2️⃣ 'through opportunities' = fırsatlar aracılığıyla",
        explain: "'Through' = aracılığıyla, vasıtasıyla.",
        tactic: "THROUGH = ARACIYLA: 'developed through / achieved through / learned through'"
    },

    {
        exam: "2021/1", no: 28, type: "cloze_item", cat: "Zaman",
        stem: "no documents from the time identifying them (28)----.",
        opts: ["had been found", "would be found", "will be found", "have been found", "were being found"],
        correct: 3,
        whatAsked: "📌 ZAMAN soruluyor.",
        polarity: "NEGATİF",
        howToSolve: "1️⃣ 'no documents' = şimdiye kadar bulunamadı\n2️⃣ Present Perfect Passive = have been found",
        explain: "Bugüne kadar hiçbir belge bulunamamış → have been found.",
        tactic: "PRESENT PERFECT PASSIVE: 'have/has been V3' = şimdiye kadar yapılmış/yapılmamış"
    },

    {
        exam: "2021/1", no: 30, type: "cloze_item", cat: "Edat",
        stem: "debate rages fiercely (30)---- whether or not these legendary gardens were real.",
        opts: ["along", "without", "for", "over", "in"],
        correct: 3,
        whatAsked: "📌 EDAT soruluyor.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ 'debate over' = bir konu hakkında tartışma\n2️⃣ COLLOCATION: 'debate over whether' = sabit kalıp",
        explain: "'Debate over' = üzerine tartışma.",
        tactic: "DEBATE OVER: 'debate/argument/discussion over + whether/topic'"
    },

    {
        exam: "2021/1", no: 32, type: "completion", cat: "Cümle Tamamlama",
        stem: "While many people in the US are only aware of anti-war and peace movements from the period of social unrest in the 1960s and 1970s, ----",
        opts: ["people and groups resist war for various reasons", "these efforts rarely receive mainstream attention", "the goals of such movements vary according to the dominant issue", "they concentrate on a variety of issues related to violence", "these notions have been in existence since long before"],
        correct: 4,
        whatAsked: "📌 While ile başlayan zıtlık cümlesinin tamamlanması.",
        polarity: "ZITLIK: 1960-70'lerdeki hareketler vs daha eski tarih",
        howToSolve: "1️⃣ While = oysa/halbuki\n2️⃣ İnsanlar sadece 60-70'leri biliyor AMA bu fikirler çok daha önceden beri var",
        explain: "Bu kavramlar çok daha önceden beri var (since long before).",
        tactic: "WHILE + ŞİMDİKİ BİLGİ → KARŞI TARAF = daha eski/farklı bilgi"
    },

    {
        exam: "2021/1", no: 33, type: "completion", cat: "Cümle Tamamlama",
        stem: "---- if food security for all people in the world is to be provided.",
        opts: ["Supermarkets can now offer frozen and fresh food year-round", "The way food is produced has changed dramatically since the Industrial Revolution", "Food supply is extremely vulnerable to economic and political interests", "Fundamental changes in global trade and the international financial system must be introduced", "Lack of access to food leads to undernourishment affecting more than 800 million people"],
        correct: 3,
        whatAsked: "📌 Koşul cümlesinin ana cümlesini tamamla.",
        polarity: "CİDDİ: Gıda güvenliği sağlanacaksa...",
        howToSolve: "1️⃣ 'if...is to be provided' = sağlanacaksa\n2️⃣ 'must be introduced' = yapılmalıdır → zorunluluk + koşul uyumu",
        explain: "Gıda güvenliği sağlanacaksa köklü değişiklikler yapılMALIdır.",
        tactic: "'MUST + IF': Koşul cümlelerinde 'must be done if X is to be achieved' kalıbı"
    },

    {
        exam: "2021/1", no: 34, type: "completion", cat: "Cümle Tamamlama",
        stem: "Because the vast changes in altitude and terrain in Ecuador can make road travel slow and difficult, ----.",
        opts: ["taxis and buses provide non-stop city transport", "telecommunication services in Ecuador are state-owned", "tourists and Ecuadorians alike utilise in-country flights as a more practical alternative", "the country harbours a lot of holiday destinations", "goods are still transported through rocky roads"],
        correct: 2,
        whatAsked: "📌 Because (sebep) → sonuç cümlesi.",
        polarity: "NEGATİF → ÇÖZÜM",
        howToSolve: "1️⃣ Yol seyahati yavaş ve zor (sebep)\n2️⃣ Sonuç: insanlar uçuşları tercih eder (pratik alternatif)",
        explain: "Kara yolu zorlu olduğu için yurt içi uçuşlar tercih ediliyor.",
        tactic: "BECAUSE + SORUN → ÇÖZÜM/ALTERNATİF: Sebep olumsuzsa sonuç bir çözüm önerisi olmalı"
    },

    {
        exam: "2021/1", no: 35, type: "completion", cat: "Cümle Tamamlama",
        stem: "Although only the well-to-do could afford to have their own carriage in Victorian England, ----",
        opts: ["electric trams were introduced at the end of the 19th century", "ordinary people could hire a private coach by making arrangements in advance", "the nobles often avoided using a public cab", "the cabs for private use were too expensive for most people", "the underground revolutionised the speed and cost of urban transportation"],
        correct: 1,
        whatAsked: "📌 Although (rağmen) → zıtlık cümlesi.",
        polarity: "ZITLIK: Zenginler vs sıradan insanlar",
        howToSolve: "1️⃣ Sadece zenginler kendi arabasına sahip olabilirdi RAĞMEN\n2️⃣ Sıradan insanlar önceden ayarlayarak kiralayabilirdi",
        explain: "Zenginler arabaya sahipken, sıradan insanlar kiralayabilirdi.",
        tactic: "ALTHOUGH + ZENGİN/SEÇKİN → AMA SIRADANLAR DA yapabilirdi"
    },

    {
        exam: "2021/1", no: 38, type: "completion", cat: "Cümle Tamamlama",
        stem: "----, written communication continues to change both in speed and fluency.",
        opts: ["As the world becomes increasingly interconnected via technologies such as e-mail and text messaging", "Given that the Internet may have some undesirable effects on written communication", "Since the development of paper facilitated communication for commoners", "Although engaging in written communication over long distances has become much easier", "Even though written communication is intricately connected to the technology of writing"],
        correct: 0,
        whatAsked: "📌 Yazılı iletişimin değişmeye devam etmesinin SEBEBİ.",
        polarity: "POZİTİF: Değişim devam ediyor",
        howToSolve: "1️⃣ 'continues to change' = değişim devam ediyor\n2️⃣ As + teknoloji bağlantısı = sebep",
        explain: "Dünya e-posta gibi teknolojilerle bağlantılı hale geldikçe yazılı iletişim değişiyor.",
        tactic: "AS + TEKNOLOJİ = DEĞİŞİM: Teknoloji gelişimi sebep, iletişim değişimi sonuç"
    },

    {
        exam: "2021/1", no: 41, type: "completion", cat: "Cümle Tamamlama",
        stem: "Very few researchers have an interest in studying whistled languages ----.",
        opts: ["whereas their intelligibility does not always match spoken languages", "although the populations that use them are in isolated areas", "so that they are most ideally used in areas with high noise", "if users could detect an entire sentence from long distances", "even though such speech has been around since ancient times"],
        correct: 4,
        whatAsked: "📌 Ana cümle + zıtlık yan cümlesi.",
        polarity: "ZITLIK: Az ilgi vs eski tarih",
        howToSolve: "1️⃣ Çok az araştırmacı ilgileniyor\n2️⃣ Even though = olmasına rağmen → eski zamanlardan beri var olmasına rağmen",
        explain: "Islıklı diller çok eski olmasına rağmen az araştırılıyor.",
        tactic: "EVEN THOUGH + ESKİ/YAYGIN → AMA AZ İLGİ: Beklentiyle zıt sonuç"
    },

    {
        exam: "2021/1", no: 42, type: "translation", cat: "Çeviri EN→TR",
        stem: "People with disabilities have always been part of society, but what has changed is how society defines these differences and how people with special needs are treated.",
        opts: ["Toplumun parçası olan engellilere yönelik farklılıkların tanımlanması değişmiştir.", "Engelliler toplumun her zaman bir parçası olmuşlardır, ancak değişen şey toplumun bu farklılıkları nasıl tanımladığı ve özel ihtiyaçları olan insanlara nasıl davranıldığı olmuştur.", "Engelliler toplumun parçası olsa da yaklaşım değişmiştir.", "Engellilerin farklılıklarının tanımlanma biçimi değişime uğramıştır.", "Engelliler parçası olmalarına rağmen toplumun yaklaşımı değişmiştir."],
        correct: 1,
        whatAsked: "📌 EN→TR çeviri sorusu.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ 'but what has changed' = 'ancak değişen şey'\n2️⃣ Bu kalıbı veren tek şık B",
        explain: "'But' = 'ancak'. 'What has changed is...' = 'değişen şey... olmuştur'.",
        tactic: "'BUT WHAT HAS CHANGED': Virgül + 'ancak değişen şey...' kalıbını şıklarda ara"
    },

    {
        exam: "2021/1", no: 54, type: "paragraph", cat: "Paragraf Tamamlama",
        stem: "Anthropology literally means the science of mankind... ---- What remained was primarily 'cultural' anthropology.",
        opts: ["This meant an emphasis on primitive societies", "It is usually impossible to study advanced societies in detail", "After the discovery of DNA, physical anthropology became more significant", "This has cast the anthropologist in the role of the defender", "With the development of zoology, sociology, and economics, anthropology lost a great deal of its territory."],
        correct: 4,
        whatAsked: "📌 Paragraf boşluğuna uygun cümle.",
        polarity: "GEÇİŞ: Kayıp → geriye kalan",
        howToSolve: "1️⃣ Sonraki cümle: 'What remained was...' (Geriye kalan...)\n2️⃣ Geriye bir şey kalması için önce kayıp olmalı\n3️⃣ 'lost territory' = alan kaybetti → geriye kalan",
        explain: "Zooloji, sosyoloji gelişince antropoloji alanının çoğunu kaybetti → geriye kültürel antropoloji kaldı.",
        tactic: "'WHAT REMAINED': Bu ifadeyi gördüğünde önceki cümlede KAYIP/AZALMA ara"
    },

    {
        exam: "2021/1", no: 55, type: "paragraph", cat: "Paragraf Tamamlama",
        stem: "Before WWII, Brazil was leading world producer... price variations left the economy vulnerable. ---- After the war, the government succeeded in rapidly industrialising...",
        opts: ["Agricultural sector was larger than industry before WWII", "Brazil became one of the only industrialised nations of South America", "Portuguese and African immigrants had impact on social life", "Government debt increased during the 1980s", "Major imports were machinery, chemical products, oil"],
        correct: 1,
        whatAsked: "📌 Paragraf boşluğuna uygun cümle.",
        polarity: "GEÇİŞ: Kırılganlık → sanayileşme",
        howToSolve: "1️⃣ Öncesi: ekonomi kırılgan\n2️⃣ Sonrası: hükümet sanayileşmeyi başardı\n3️⃣ Araya sanayileşmenin sonucu gelmeli",
        explain: "Brezilya sanayileşmiş ülkelerden biri ve endüstriyel ürün ihracatçısı oldu.",
        tactic: "KÖPRÜ CÜMLESİ: Önce sorun, sonra çözüm varsa araya çözümün SONUCU gelir"
    },

    {
        exam: "2021/1", no: 56, type: "paragraph", cat: "Paragraf Tamamlama",
        stem: "The purpose of a library is to facilitate communication... ---- For example, technological methods of information retrieval make it possible to index books at the level of chapters.",
        opts: ["Some digital library collections contain images", "Like all professions, librarianship offers specialties", "Digital libraries provide many opportunities to improve upon paper libraries.", "A library must have a collection of materials", "People tend to associate 'librarian' with anyone who works in a paper library"],
        correct: 2,
        whatAsked: "📌 Paragraf boşluğuna uygun cümle.",
        polarity: "GEÇİŞ: Genel → örnek",
        howToSolve: "1️⃣ Sonraki cümle: 'For example' (Örneğin) → dijital avantaj örneği\n2️⃣ Öncesinde genel bir 'dijital avantaj' cümlesi olmalı",
        explain: "Dijital kütüphaneler geliştirme fırsatları sunar → örneğin indeksleme.",
        tactic: "'FOR EXAMPLE' ŞIFRESI: Bu ifadeyi gördüğünde boşluğa GENEL/ŞEMSİYE cümle gelir"
    },

    {
        exam: "2021/1", no: 57, type: "paragraph", cat: "Paragraf Tamamlama",
        stem: "The Nile was a great source of life... civilisation grew up along the river's banks. ---- The Egyptians relied on it for transportation and entertainment.",
        opts: ["Ancient people wore jewellery to honour their gods", "High rainfall would cause the waters to rise rapidly", "The farming year began following annual flooding", "Pharaohs would ride on large ceremonial boats", "Every aspect of ancient Egyptian daily life depended on the Nile."],
        correct: 4,
        whatAsked: "📌 Paragraf boşluğuna uygun cümle.",
        polarity: "GEÇİŞ: Genel → detay",
        howToSolve: "1️⃣ Sonraki cümle: ulaşım, eğlence, tarım örnekleri\n2️⃣ Öncesinde tüm bunları kapsayan ŞEMSİYE cümle olmalı\n3️⃣ 'Every aspect' = her yön → hepsini kapsar",
        explain: "Günlük hayatın HER YÖNÜ Nil'e bağlıydı → sonra örnekler.",
        tactic: "ŞEMSİYE CÜMLESİ: Sonrasında örnekler varsa boşluğa 'every/all/various' içeren genel cümle gelir"
    },

    {
        exam: "2021/1", no: 60, type: "irrelevant", cat: "İlgisiz Cümle",
        stem: "(I) Elizabeth I reigned as queen 1558-1603. (II) England began its rise. (III) Popular culture flourished. (IV) Elizabeth inherited a troubled England. (V) She encouraged free inquiry.",
        opts: ["I", "II", "III", "IV", "V"],
        correct: 3,
        whatAsked: "📌 Anlam akışını bozan cümle.",
        polarity: "I,II,III,V = POZİTİF gelişmeler. IV = NEGATİF sorunlar",
        howToSolve: "1️⃣ I,II,III,V: Yükseliş, kültür, bilim = pozitif\n2️⃣ IV: Enflasyon, iflas, savaş = negatif\n3️⃣ Yön bozan = IV",
        explain: "IV. cümle pozitif akışı negatife çevirir ve geçmişe atlar.",
        tactic: "POLARİTE DEĞİŞİMİ: 4 cümle aynı yönde, 1 cümle zıt yöndeyse → zıt olan ilgisiz"
    },

    {
        exam: "2021/1", no: 61, type: "irrelevant", cat: "İlgisiz Cümle",
        stem: "(I) Poultry in human symbolism and legend. (II) Geese saved Rome. (III) Pigeons offered as sacrifices. (IV) Turkey as symbol of envy. (V) Chicken was affordable to keep.",
        opts: ["I", "II", "III", "IV", "V"],
        correct: 4,
        whatAsked: "📌 Anlam akışını bozan cümle.",
        polarity: "I-IV = Sembolizm/efsane. V = Ekonomik bilgi",
        howToSolve: "1️⃣ I: Ana fikir = sembolizm ve efsane\n2️⃣ II: Kaz efsanesi, III: Güvercin kurbanı, IV: Hindi sembolü\n3️⃣ V: Tavuk ucuz → ekonomik bilgi, sembolizmden kopuk",
        explain: "V. cümle sembolizm/efsane temasından koparak ekonomik bilgi verir.",
        tactic: "TEMA KAYMASI: Ana fikirdeki anahtar kelimeleri (symbolism, legend) kontrol et"
    },

    {
        exam: "2021/1", no: 62, type: "irrelevant", cat: "İlgisiz Cümle",
        stem: "(I) Laws requiring historic site protection. (II) Historic buildings are few of cultural resources. (III) Preservation specialists work in foundations. (IV) They work as lobbyists. (V) Sometimes spend more time raising money.",
        opts: ["I", "II", "III", "IV", "V"],
        correct: 1,
        whatAsked: "📌 Anlam akışını bozan cümle.",
        polarity: "I,III,IV,V = Yasalar ve uzmanlar. II = Genel tanım",
        howToSolve: "1️⃣ I: Yasalar. III,IV,V: Uzmanlar (they zamiri)\n2️⃣ II: 'Kültürel kaynaklardan birkaçıdır' → geniş felsefi boyut\n3️⃣ Odak kayması II'de",
        explain: "II. cümle 'uzmanlar ve koruma yasaları' odağından koparak genel tanım yapar.",
        tactic: "ODAK KAYMASI: 'They' zamirinin kimi gösterdiğini takip et"
    },

    {
        exam: "2021/1", no: 63, type: "irrelevant", cat: "İlgisiz Cümle",
        stem: "(I) Aborigines Dream Time belief. (II) Events are sacred. (III) Communal ceremony. (IV) White settlers enjoyed spectacle. (V) Song cycles and dancing.",
        opts: ["I", "II", "III", "IV", "V"],
        correct: 3,
        whatAsked: "📌 Anlam akışını bozan cümle.",
        polarity: "I,II,III,V = Yerli inanç/ritüel. IV = Beyaz yerleşimciler",
        howToSolve: "1️⃣ I-III,V: Aborjin kutsal inancı ve ritüelleri\n2️⃣ IV: Beyaz yerleşimcilerin eğlencesi\n3️⃣ Odak yerlilerden beyaz adama kayıyor",
        explain: "IV. cümle kutsal inanç temasından çıkıp beyaz adamın bakış açısına kayar.",
        tactic: "ÖZNE DEĞİŞİMİ: Paragraftaki özne kimse (Aborigines) onu takip et"
    },

    {
        exam: "2021/1", no: 64, type: "irrelevant", cat: "İlgisiz Cümle",
        stem: "(I) Brain mechanism stops dreaming from triggering movements. (II) Leads to mumbling and speech. (III) Stress increases body movements. (IV) Content of sleep talking varies. (V) Influenced by recent events.",
        opts: ["I", "II", "III", "IV", "V"],
        correct: 2,
        whatAsked: "📌 Anlam akışını bozan cümle.",
        polarity: "I,II,IV,V = Uykuda konuşma. III = Vücut hareketleri",
        howToSolve: "1️⃣ II: speech, IV: sleep talking → konu: uykuda KONUŞMA\n2️⃣ III: body movements → bedensel HAREKET\n3️⃣ Konuşmadan harekete sapma",
        explain: "III. cümle uykuda konuşma konusundan bedensel harekete kayar.",
        tactic: "ANAHTAR KELİME TAKİBİ: 'speech/talking' vs 'body movements' → farklı konu"
    },

    {
        exam: "2021/1", no: 65, type: "irrelevant", cat: "İlgisiz Cümle",
        stem: "(I) Discussion of early bilingualism consequences. (II) Historically seen as dangerous. (III) Bilingualism is product of second language learning. (IV) Research shows cognitive advantages. (V) Advantages are small.",
        opts: ["I", "II", "III", "IV", "V"],
        correct: 2,
        whatAsked: "📌 Anlam akışını bozan cümle.",
        polarity: "I,II,IV,V = ERKEN iki dillilik. III = Genel tanım",
        howToSolve: "1️⃣ Anahtar: 'Early bilingualism' (erken yaşta)\n2️⃣ III: 'early' yok, ansiklopedik tanım\n3️⃣ Erken yaş odağından kopma",
        explain: "III. cümle 'erken yaş' odağından koparak genel tanım yapar.",
        tactic: "'EARLY' KELİMESİ: Tüm cümlelerde var ama III'te yok → odak kayması"
    },

    {
        exam: "2021/1", no: 66, type: "reading", cat: "Okuma-Gaziantep",
        stem: "According to the passage, Gaziantep's cuisine ----.",
        opts: ["has always been popular among foodie travellers", "offers several different pastries made with pistachio", "is known worldwide for its pistachio baklava", "includes authentic foods from diverse civilisations", "has delicious dishes whose names tourists learn before visiting"],
        correct: 2,
        whatAsked: "📌 Detay sorusu.",
        polarity: "POZİTİF",
        howToSolve: "1️⃣ 'world's most famous pistachio baklava' = dünya çapında ünlü\n2️⃣ 'known worldwide' = eş anlamlı",
        explain: "'is known worldwide for its pistachio baklava' = dünya çapında bilinir.",
        tactic: "EŞ ANLAM ARA: Metindeki 'world's most famous' → şıktaki 'known worldwide'"
    },

    {
        exam: "2021/1", no: 67, type: "reading", cat: "Okuma-Gaziantep",
        stem: "According to the passage, some parts of the city having ancient heritage ----.",
        opts: ["have lately undergone some restorations", "attract tourists from all around the world", "have recently lost their past magnificence", "are now being renovated with extreme care", "were under risk of demolition before they were restored"],
        correct: 0,
        whatAsked: "📌 Detay sorusu.",
        polarity: "POZİTİF",
        howToSolve: "1️⃣ 'have been recently restored' = yakın zamanda restore edildi\n2️⃣ 'lately' = recently eş anlamlı",
        explain: "'recently restored' = 'lately undergone restorations'.",
        tactic: "ZAMAN ZARFI EŞLEŞMESİ: 'recently' = 'lately' = 'not long ago'"
    },

    {
        exam: "2021/1", no: 68, type: "reading", cat: "Okuma-Gaziantep",
        stem: "It is clearly stated that before the arrival of the Seljuk Turks, ----.",
        opts: ["great empires battled fiercely", "the Byzantines had the most significant impact", "Gaziantep was a region that lacked political stability", "Turks mainly lived in neighbouring regions", "the city suffered from conflicts caused by the Arabs"],
        correct: 2,
        whatAsked: "📌 Detay sorusu.",
        polarity: "NEGATİF",
        howToSolve: "1️⃣ 'politically unstable' = siyasi olarak istikrarsız\n2️⃣ 'lacked political stability' = eş anlamlı",
        explain: "'politically unstable' = 'lacked political stability'.",
        tactic: "SIFAT→İSİM DÖNÜŞÜMLERİ: 'unstable' → 'lacked stability'"
    },

    {
        exam: "2021/1", no: 69, type: "reading", cat: "Okuma-Tolstoy",
        stem: "the 'pursuit of happiness' as a phrase ----.",
        opts: ["means one cannot really capture happiness", "indicates that few people make an effort", "constitutes part of human nature", "implies that happiness is an external concept that could be chased and achieved", "is a title of Tolstoy's works"],
        correct: 3,
        whatAsked: "📌 İfade analizi.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ 'outside of us' → 'external concept'\n2️⃣ 'capture it' → 'chased and achieved'",
        explain: "Mutluluk dışsal bir kavramdır ve kovalanıp başarılabilir.",
        tactic: "ANAHTAR KELİME ÇEVİRİSİ: 'outside' = 'external', 'capture' = 'chase/achieve'"
    },

    {
        exam: "2021/1", no: 70, type: "reading", cat: "Okuma-Tolstoy",
        stem: "in Tolstoy's novels, ----.",
        opts: ["characters seek happiness in various fields with no satisfying long-lasting outcomes", "pursuit of romantic love is ridiculed", "promise of happiness is deceptive but some achieve it", "characters seek bliss knowing its temporary nature", "joining battles brings happiness to soldiers"],
        correct: 0,
        whatAsked: "📌 Detay sorusu.",
        polarity: "NEGATİF",
        howToSolve: "1️⃣ Karakterler savaş, aşk, parada arar → various fields\n2️⃣ 'leave behind emptiness' → no satisfying long-lasting outcomes",
        explain: "Farklı yollarla aranan mutluluk tatmin edici ve kalıcı sonuç vermiyor.",
        tactic: "NEGATİF SONUÇ: 'emptiness/destruction' = 'no satisfying outcomes'"
    },

    {
        exam: "2021/1", no: 71, type: "reading", cat: "Okuma-Tolstoy",
        stem: "the irony implied in Tolstoy's works is that ----.",
        opts: ["happiness is elusive but can be attained with will", "the more one tries to attain happiness, the more sadness this chase leads to", "harmony in relationships won't bring sustainable happiness", "temporary bliss turns into intense happiness", "feverish pursuit causes disasters in romantic love"],
        correct: 1,
        whatAsked: "📌 İroni/paradoks sorusu.",
        polarity: "PARADOKSİK",
        howToSolve: "1️⃣ 'pursuit of happiness results in deep unhappiness'\n2️⃣ 'the more...the more sadness' = aynı paradoks",
        explain: "Mutluluğu ne kadar ararsan o kadar mutsuz olursun.",
        tactic: "THE MORE...THE MORE: Paradoks sorularında bu kalıbı ara"
    },

    {
        exam: "2021/1", no: 72, type: "reading", cat: "Okuma-Bilimsel Dernekler",
        stem: "'disseminate' is closest in meaning to ----.",
        opts: ["refute", "spread", "possess", "substitute", "approve"],
        correct: 1,
        whatAsked: "📌 Kelime anlamı sorusu.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ 'shared by everyone' = herkes tarafından paylaşılıyor\n2️⃣ Disseminate = spread (yaymak)",
        explain: "Disseminate = spread (yaymak, dağıtmak).",
        tactic: "BAĞLAM İPUCU: 'shared by everyone' → yaymak = spread"
    },

    {
        exam: "2021/1", no: 73, type: "reading", cat: "Okuma-Bilimsel Dernekler",
        stem: "Royal Swedish Academy of Sciences ----.",
        opts: ["was initially meant as national but now functions internationally", "is less active than Royal Society despite more members", "is like Royal Society in many ways though founded later", "is the most important international association for media relations", "serves a remarkable function in the advancement of international research"],
        correct: 4,
        whatAsked: "📌 Detay sorusu.",
        polarity: "POZİTİF",
        howToSolve: "1️⃣ 'stronger role in promoting research in different countries'\n2️⃣ 'advancement of international research' = eş anlamlı",
        explain: "Uluslararası araştırmaların ilerletilmesinde önemli işlev görür.",
        tactic: "'PROMOTING' = 'ADVANCEMENT': Teşvik etmek = ilerletmek"
    },

    {
        exam: "2021/1", no: 74, type: "reading", cat: "Okuma-Bilimsel Dernekler",
        stem: "scientific associations ----.",
        opts: ["were founded for quick circulation of interdisciplinary research", "are a sign of the successful establishment of a scientific subdiscipline", "are criticised unless they support international research", "should commit to research to encourage Nobel prize winners", "give priority to fund-raising"],
        correct: 1,
        whatAsked: "📌 Ana fikir sorusu.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ 'best way to see subdiscipline has been created → look for founding of association'\n2️⃣ 'sign of successful establishment' = aynı anlam",
        explain: "Derneğin kurulması, bir alt disiplinin başarıyla kurulduğunun işaretidir.",
        tactic: "SON CÜMLE = ANA FİKİR: Paragrafın son cümlesi genelde ana fikri özetler"
    },

    {
        exam: "2021/1", no: 75, type: "reading", cat: "Okuma-Yaşam Süresi",
        stem: "life expectancy ----.",
        opts: ["is a concept developing countries pay more attention to", "is not as reliable as life span", "is the most important difference between developed and developing countries", "could be used as an indicator of a country's level of socioeconomic development", "refers to the age the longest-lived members can reach"],
        correct: 3,
        whatAsked: "📌 Çıkarım sorusu.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ 'related to its socioeconomic development'\n2️⃣ 'indicator of' = 'related to' eş anlamlı",
        explain: "Yaşam beklentisi sosyoekonomik gelişmişliğin GÖSTERGESİ olarak kullanılabilir.",
        tactic: "'RELATED TO' = 'INDICATOR OF': İlişkili = göstergesi"
    },

    {
        exam: "2021/1", no: 76, type: "reading", cat: "Okuma-Yaşam Süresi",
        stem: "Japan ----.",
        opts: ["is the only developed country with higher life expectancy than US", "is currently the country with the highest life expectancy in the world", "has been cooperating with southern Europe", "does better on life expectancy at birth but not overall", "has dramatic improvement despite high mortality from heart disease"],
        correct: 1,
        whatAsked: "📌 Detay sorusu.",
        polarity: "POZİTİF",
        howToSolve: "1️⃣ 'world leader in life expectancy'\n2️⃣ 'world leader' = 'highest in the world'",
        explain: "Japonya yaşam beklentisinde dünya lideridir.",
        tactic: "'WORLD LEADER' = 'HIGHEST IN THE WORLD': Birebir eş anlam"
    },

    {
        exam: "2021/1", no: 77, type: "reading", cat: "Okuma-Yaşam Süresi",
        stem: "The passage is mainly about ----.",
        opts: ["difference between life expectancy and life span", "how to increase life expectancy in developing countries", "differences across genders", "international differences in life expectancy", "socioeconomic causes and outcomes"],
        correct: 3,
        whatAsked: "📌 Ana fikir sorusu.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ ABD, Japonya, Avrupa karşılaştırması\n2️⃣ Ülkeler arası farklar = international differences",
        explain: "Paragraf uluslararası yaşam beklentisi farklarını tartışıyor.",
        tactic: "ANA FİKİR = EN GENİŞ KAPSAM: Tüm paragrafı özetleyen en genel şık"
    },

    {
        exam: "2021/1", no: 78, type: "reading", cat: "Okuma-TV Şiddeti",
        stem: "Children's excessive exposure to TV in the US is concerning because ----.",
        opts: ["most children do poorly on school subjects", "there is not enough empirical evidence", "producers admit children may act out what they see", "violence is present in much of the content children watch", "children prefer violent TV shows to cartoons"],
        correct: 3,
        whatAsked: "📌 Detay sorusu.",
        polarity: "NEGATİF",
        howToSolve: "1️⃣ 'large proportion of what children watch is violent'\n2️⃣ 'violence is present in much of the content' = eş anlamlı",
        explain: "Çocukların izlediği içeriğin büyük bölümü şiddet içeriklidir.",
        tactic: "'LARGE PROPORTION' = 'MUCH OF': Büyük kısmı = çoğunda"
    },

    {
        exam: "2021/1", no: 79, type: "reading", cat: "Okuma-TV Şiddeti",
        stem: "'unfounded' is closest in meaning to ----.",
        opts: ["undeniable", "irreversible", "respectable", "groundless", "threatening"],
        correct: 3,
        whatAsked: "📌 Kelime anlamı.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ Unfounded = temelsiz, asılsız\n2️⃣ Groundless = zemin/temel yoksunu = aynı anlam",
        explain: "Unfounded = groundless (temelsiz, asılsız).",
        tactic: "UN-FOUNDED = GROUND-LESS: İkisi de 'temel/zemin yok' demek"
    },

    {
        exam: "2021/1", no: 80, type: "reading", cat: "Okuma-TV Şiddeti",
        stem: "the experiment by Albert Bandura is significant ----.",
        opts: ["but has not received attention it deserves", "because it was the first to use toys", "since conducted with TV programme producers", "although more evidence contradicts its findings", "as it led to the development of a new type of learning theory"],
        correct: 4,
        whatAsked: "📌 Önem sorusu.",
        polarity: "POZİTİF",
        howToSolve: "1️⃣ 'prompted Bandura to describe a new type of learning theory'\n2️⃣ 'led to development of new learning theory' = eş anlamlı",
        explain: "Bandura'nın deneyi yeni bir öğrenme teorisinin geliştirilmesine yol açtı.",
        tactic: "'PROMPTED TO DESCRIBE' = 'LED TO DEVELOPMENT': Aynı ifade farklı kelimelerle"
    },

    {
        exam: "2021/2", no: 1, type: "vocabulary", cat: "Zarf",
        stem: "Originating in China and voyaging first in trading caravans and then along maritime routes, tea ---- conquered Western tastes.",
        opts: ["accurately", "similarly", "presently", "adversely", "gradually"],
        correct: 4,
        whatAsked: "📌 Süreç anlatan ZARF soruluyor.",
        polarity: "POZİTİF",
        howToSolve: "1️⃣ Önce karavanlarla, sonra deniz yoluyla = süreç\n2️⃣ Süreç zarfı = gradually (yavaş yavaş)",
        explain: "Çay zamanla Batı damak zevkini fethetti.",
        tactic: "SÜREÇ = GRADUALLY: 'first...then...' kalıbını gördüğünde cevap gradually"
    },

    {
        exam: "2021/2", no: 2, type: "vocabulary", cat: "Fiil",
        stem: "Infants become emotionally attached to the people with whom they ---- most often and most lovingly.",
        opts: ["consult", "compete", "quarrel", "interact", "speculate"],
        correct: 3,
        whatAsked: "📌 Bebeklerin bağlandığı kişilerle ne yaptığını anlatan FİİL.",
        polarity: "POZİTİF",
        howToSolve: "1️⃣ 'with whom' = interact WITH kalıbı\n2️⃣ Bebekler en çok etkileşime girdikleri kişilere bağlanır",
        explain: "'Interact with' = etkileşime girmek.",
        tactic: "WITH WHOM = INTERACT: 'with whom they interact' sabit kalıp"
    },

    {
        exam: "2021/2", no: 3, type: "vocabulary", cat: "Phrasal Verb",
        stem: "The domestication of fire by humans was the first great ecological transformation ---- by humans.",
        opts: ["brought about", "pulled down", "filled out", "put through", "given up"],
        correct: 0,
        whatAsked: "📌 'Meydana getirmek' anlamında PHRASAL VERB.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ Bir dönüşüme SEBEP OLMAK = bring about\n2️⃣ Pasif hali: brought about",
        explain: "'Brought about' = meydana getirmek, sebep olmak.",
        tactic: "BRING ABOUT = CAUSE/PRODUCE: Dönüşüm/değişim + by = brought about by"
    },

    {
        exam: "2021/2", no: 7, type: "tense", cat: "Zaman",
        stem: "By the 20th century, photography ---- so advanced that sports ---- and illustrated in daily newspapers.",
        opts: ["had become / were being photographed", "has become / are being photographed", "became / had been photographed", "would have become / were photographed", "was becoming / have been photographed"],
        correct: 0,
        whatAsked: "📌 ZAMAN UYUMU sorusu.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ 'By the 20th century' = geçmişte tamamlanmış süreç → Past Perfect\n2️⃣ had become = Past Perfect ✅\n3️⃣ Tek Past Perfect şık A",
        explain: "'By + geçmiş zaman' = Past Perfect (had V3).",
        tactic: "BY + GEÇMİŞ = HAD V3: 'By the time/century' → kesinlikle Past Perfect"
    },

    {
        exam: "2021/2", no: 8, type: "tense", cat: "Zaman",
        stem: "Big social media companies have a responsibility ---- every possible action to ensure that their applications ---- by criminals.",
        opts: ["to take / are not exploited", "taking / will not be exploited", "to be taken / would not be exploited", "being taken / have not been exploited", "having taken / were not exploited"],
        correct: 0,
        whatAsked: "📌 ZAMAN ve YAPI sorusu.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ 'responsibility TO do' = -mek sorumluluğu → to take\n2️⃣ Genel geçer → Present Passive = are not exploited",
        explain: "'Responsibility to take' + 'are not exploited' (Geniş Zaman Pasif).",
        tactic: "RESPONSIBILITY + TO V1: 'have a responsibility to + fiil' sabit kalıp"
    },

    {
        exam: "2024/1", no: 4, type: "vocabulary", cat: "Zarf",
        stem: "Some of the old towns in Türkiye, ---- Safranbolu, offer accommodation in restored mansions and family homes around the historic town centre.",
        opts: ["notably", "exaggeratedly", "ironically", "equally", "implicitly"],
        correct: 0,
        whatAsked: "📌 Örnek veren ZARF soruluyor.",
        polarity: "POZİTİF",
        howToSolve: "1️⃣ Virgüller arası = ek bilgi/örnek\n2️⃣ 'notably' = özellikle, bilhassa → örnek verme zarfı",
        explain: "'Notably' = özellikle, bilhassa. Safranbolu örnektir.",
        tactic: "NOTABLY = ESPECIALLY: Virgüller arasında örnek verirken kullanılır"
    },

    {
        exam: "2024/1", no: 10, type: "preposition", cat: "Edat",
        stem: "The earliest civilisation in Europe, the Minoans built palaces such as Knossos ---- their island home of Crete, and set up trading centres ---- the Mediterranean.",
        opts: ["on / across", "in / about", "beyond / at", "with / below", "through / into"],
        correct: 0,
        whatAsked: "📌 İki EDAT soruluyor.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ Ada ÜZERİNDE = on (on Crete)\n2️⃣ Akdeniz BOYUNCA = across (across the Mediterranean)",
        explain: "'On Crete' = Girit'te. 'Across the Mediterranean' = Akdeniz boyunca.",
        tactic: "ON + ADA: Adalarda 'on' kullanılır (on Crete, on Cyprus). ACROSS = boyunca"
    },

    {
        exam: "2024/1", no: 16, type: "connector", cat: "Zıtlık Bağlacı",
        stem: "---- the number of people engaged in farming declined rapidly in industrialised nations, agricultural outputs soared in the early 20th century.",
        opts: ["As soon as", "After", "Given that", "Even though", "Just as"],
        correct: 3,
        whatAsked: "📌 ZITLIK bağlacı soruluyor.",
        polarity: "ZITLIK: Çiftçi azaldı vs üretim arttı",
        howToSolve: "1️⃣ 'declined' (-) vs 'soared' (+) = ZIT yönler\n2️⃣ Azalmasına RAĞMEN arttı = Even though",
        explain: "Çiftçi sayısı azalmasına rağmen tarımsal üretim fırladı.",
        tactic: "DECLINED vs SOARED = ZITLIK: Biri düştü biri çıktıysa → Even though/Although"
    },

    {
        exam: "2019/2", no: 1, type: "vocabulary", cat: "İsim",
        stem: "In the US, the recent trend toward accountability in education has increased the legal ---- for becoming and remaining certified as a teacher.",
        opts: ["requirements", "incidents", "facilities", "attitudes", "implications"],
        correct: 0,
        whatAsked: "📌 Yasal gereklilikler anlamında İSİM.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ 'legal ____' = yasal ...\n2️⃣ 'for becoming certified' = sertifika almak için → gereklilikler",
        explain: "'Legal requirements' = yasal gereklilikler.",
        tactic: "LEGAL + ___: 'legal requirements/obligations/regulations' sabit kalıplar"
    },

    {
        exam: "2019/2", no: 6, type: "vocabulary", cat: "Phrasal Verb",
        stem: "All species tend to produce more offspring than the environment can support, and this ---- intense competition for living space.",
        opts: ["results in", "sets out", "works out", "puts off", "takes on"],
        correct: 0,
        whatAsked: "📌 'Sonuç vermek' anlamında PHRASAL VERB.",
        polarity: "NEGATİF",
        howToSolve: "1️⃣ 'this ____' = bu ... yol açar\n2️⃣ 'results in' = -ile sonuçlanır, -e yol açar",
        explain: "'Results in' = ile sonuçlanır, yol açar.",
        tactic: "RESULTS IN = LEADS TO = CAUSES: Sebep-sonuç phrasal verb'leri"
    },

    {
        exam: "2024/2", no: 1, type: "vocabulary", cat: "Fiil",
        stem: "Despite several generations of Western influence, Maori society has generally ---- a positive view towards older people.",
        opts: ["retained", "denied", "exploited", "provoked", "separated"],
        correct: 0,
        whatAsked: "📌 'Korumak/sürdürmek' anlamında FİİL.",
        polarity: "POZİTİF",
        howToSolve: "1️⃣ 'Despite' = -e rağmen → Batı etkisine rağmen\n2️⃣ 'retained a positive view' = olumlu bakışı korudu",
        explain: "'Retained' = sürdürdü, korudu.",
        tactic: "RETAIN = KEEP/MAINTAIN: 'retain a view/tradition/control' sınav favorisi"
    },

    {
        exam: "2024/2", no: 59, type: "irrelevant", cat: "İlgisiz Cümle",
        stem: "(I) Hieroglyphs forgotten for 1000+ years. (II) Rosetta Stone found 1799. (III) Same text in three scripts. (IV) Only pharaohs and priests could write hieroglyphs. (V) Champollion decoded hieroglyphs.",
        opts: ["I", "II", "III", "IV", "V"],
        correct: 3,
        whatAsked: "📌 Anlam akışını bozan cümle.",
        polarity: "I,II,III,V = Çözüm süreci. IV = Ek bilgi",
        howToSolve: "1️⃣ I→II→III→V: Unutulma→Rosetta bulunması→3 yazı→Çözümleme\n2️⃣ IV: Kim yazabilirdi → ana akışla ilgisiz ek bilgi",
        explain: "IV. cümle çözüm sürecinden koparak kim yazabilirdi bilgisi verir.",
        tactic: "KRONOLOJİ BOZULMASI: Olaylar sıralıysa araya giren genel bilgi = ilgisiz"
    },

    {
        exam: "2025/1", no: 1, type: "vocabulary", cat: "Sıfat",
        stem: "Libraries and schools have been granted exemptions since these institutions are supposed to make knowledge widely ---- to the public.",
        opts: ["variable", "accessible", "debatable", "comprehensive", "superficial"],
        correct: 1,
        whatAsked: "📌 Bilginin halka nasıl sunulacağını anlatan SIFAT.",
        polarity: "POZİTİF",
        howToSolve: "1️⃣ 'make knowledge widely ____' = bilgiyi geniş çapta ...\n2️⃣ 'accessible' = erişilebilir",
        explain: "'Make accessible' = erişilebilir kılmak.",
        tactic: "MAKE + SIFAT: 'make accessible/available/possible' kalıpları"
    },

    {
        exam: "2025/1", no: 62, type: "irrelevant", cat: "İlgisiz Cümle",
        stem: "(I) Yeşilırmak 418 km course. (II) Basin area 20,000 sq km. (III) Part of Pontus kingdom. (IV) Rises in mountains, flows to Black Sea near Samsun. (V) Highest flow March-July.",
        opts: ["I", "II", "III", "IV", "V"],
        correct: 2,
        whatAsked: "📌 Anlam akışını bozan cümle.",
        polarity: "I,II,IV,V = Nehir fiziksel bilgileri. III = Tarihsel krallık",
        howToSolve: "1️⃣ I,II,IV,V: Nehrin uzunluğu, havzası, akışı\n2️⃣ III: Pontus Krallığı → tarihsel bilgi, nehir fiziksel özelliklerinden kopuk",
        explain: "III. cümle fiziksel nehir bilgilerinden tarihsel bilgiye kayar.",
        tactic: "FİZİKSEL vs TARİHSEL: Konu fiziksel coğrafyaysa tarihsel bilgi = ilgisiz"
    },

    {
        exam: "2023/1", no: 1, type: "vocabulary", cat: "Fiil",
        stem: "Children can be assisted to perform well at school if it is ---- that their parents play a causal role.",
        opts: ["ensured", "complained", "resisted", "neglected", "concealed"],
        correct: 0,
        whatAsked: "📌 'Sağlanmak' anlamında FİİL.",
        polarity: "POZİTİF",
        howToSolve: "1️⃣ 'if it is ____' = eğer ... sağlanırsa\n2️⃣ 'ensured' = sağlanırsa, garanti edilirse",
        explain: "'Ensured' = sağlandı, garanti edildi.",
        tactic: "ENSURE THAT = MAKE SURE THAT: 'it is ensured that...' pasif kalıp"
    },

    {
        exam: "2023/2", no: 1, type: "vocabulary", cat: "Phrasal Verb",
        stem: "Cybercrimes are growing as more people possess computers and ---- them for daily tasks such as shopping and banking.",
        opts: ["reflect on", "get through", "depend on", "bring about", "fall for"],
        correct: 2,
        whatAsked: "📌 'Bağımlı olmak' anlamında PHRASAL VERB.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ Bilgisayarları günlük işler için kullanmak = bağımlı olmak\n2️⃣ 'depend on' = -e bağlı olmak, güvenmek",
        explain: "'Depend on' = -e bağlı olmak, güvenmek.",
        tactic: "DEPEND ON = RELY ON: Günlük hayatta bir şeye GÜVENMEKten bahsediliyorsa"
    },

    {
        exam: "2022/2", no: 1, type: "vocabulary", cat: "Fiil",
        stem: "In England, the animal rights movement had its origins in an 1822 law intended to ---- cruelty to farm animals.",
        opts: ["prevent", "sustain", "foster", "enforce", "adopt"],
        correct: 0,
        whatAsked: "📌 'Önlemek' anlamında FİİL.",
        polarity: "NEGATİF→POZİTİF",
        howToSolve: "1️⃣ Yasa + zulüm (cruelty) → önlemek\n2️⃣ 'prevent cruelty' = zulmü önlemek",
        explain: "'Prevent cruelty' = zulmü önlemek.",
        tactic: "PREVENT = STOP/AVOID: Yasa + olumsuz şey → prevent/prohibit/ban"
    },

    {
        exam: "2020/1", no: 6, type: "vocabulary", cat: "Phrasal Verb",
        stem: "Hunter-gatherer societies usually ---- bands of approximately 50 individuals who are related through marriage.",
        opts: ["fall behind", "put on", "bring down", "consist of", "come through"],
        correct: 3,
        whatAsked: "📌 'Oluşmak' anlamında PHRASAL VERB.",
        polarity: "NÖTR",
        howToSolve: "1️⃣ Topluluklar 50 bireyden oluşur\n2️⃣ 'consist of' = -den oluşmak",
        explain: "'Consist of' = -den oluşmak.",
        tactic: "CONSIST OF = BE MADE UP OF = COMPRISE: Yapı/içerik tanımlarında"
    },

    {
        exam: "2020/1", no: 11, type: "connector", cat: "Zıtlık Bağlacı",
        stem: "---- access to technology resources was previously cited as the most challenging obstacle for teachers, the lack of time is currently seen as a major challenge.",
        opts: ["Since", "Whereas", "In case", "As if", "Whenever"],
        correct: 1,
        whatAsked: "📌 Geçmiş vs şimdi karşılaştırması.",
        polarity: "ZITLIK: previously vs currently",
        howToSolve: "1️⃣ 'previously' vs 'currently' = zaman zıtlığı\n2️⃣ Whereas = oysa, halbuki",
        explain: "Eskiden teknoloji sorundu AMA şimdi zaman sorun.",
        tactic: "PREVIOUSLY vs CURRENTLY = WHEREAS: Zaman karşılaştırması"
    },

]; }
    },

    getWeakAreas() {
        const data = this.getAll().filter(d => !d.mastered);
        const byType = {};
        data.forEach(d => {
            if (!byType[d.type]) byType[d.type] = { count: 0, total: 0 };
            byType[d.type].count++;
            byType[d.type].total += d.wrongCount;
        });
        return byType;
    },

    getUnmastered() {
        return this.getAll().filter(d => !d.mastered).sort((a, b) => b.wrongCount - a.wrongCount);
    },

    getStats() {
        const all = this.getAll();
        return {
            total: all.length,
            mastered: all.filter(d => d.mastered).length,
            unmastered: all.filter(d => !d.mastered).length,
            mostWrong: all.sort((a, b) => b.wrongCount - a.wrongCount).slice(0, 5)
        };
    }
};

// Export
window.YokdilExamBank = YokdilExamBank;
window.WeaknessTracker = WeaknessTracker;
