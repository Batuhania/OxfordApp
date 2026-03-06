
import json
import os

# --- CURATED HIGH-QUALITY DATASET (Sample of ~50 common words per level) ---
# Format: "word": { "m": ["mean1", "mean2"], "tr": "Translation", "ex": "Example sentence." }
ENRICHMENT_DATA = {
    # A1
    "about": { "m": ["hakkında", "yaklaşık"], "tr": "Bu film **hakkında** ne düşünüyorsun?", "ex": "What do you think **about** this movie?" },
    "above": { "m": ["yukarıda", "üzerinde"], "tr": "Uçak bulutların **üzerinde** uçuyordu.", "ex": "The plane was flying **above** the clouds." },
    "across": { "m": ["karşısında", "karşıya"], "tr": "O, caddenin **karşısında** yaşıyor.", "ex": "She lives **across** the street." },
    "action": { "m": ["eylem", "hareket"], "tr": "Kelimelerden çok **eylemler** önemlidir.", "ex": "Actions speak louder than words." },
    "activity": { "m": ["aktivite", "faaliyet"], "tr": "Boş zamanlarımda açık hava **aktivitelerini** severim.", "ex": "I like outdoor **activities** in my free time." },
    "actor": { "m": ["oyuncu", "aktör"], "tr": "En sevdiği **oyuncu** kim?", "ex": "Who is his favorite **actor**?" },
    "actress": { "m": ["kadın oyuncu", "aktris"], "tr": "O ödüllü bir **aktris**.", "ex": "She is an award-winning **actress**." },
    "add": { "m": ["eklemek", "toplamak"], "tr": "Lütfen listeye benim adımı **ekle**.", "ex": "Please **add** my name to the list." },
    "address": { "m": ["adres", "hitap etmek"], "tr": "Lütfen **adresinizi** buraya yazın.", "ex": "Please write your **address** here." },
    "adult": { "m": ["yetişkin"], "tr": "Bu film sadece **yetişkinler** içindir.", "ex": "This movie is for **adults** only." },
    "advice": { "m": ["tavsiye", "öğüt"], "tr": "Sana küçük bir **tavsiye** verebilir miyim?", "ex": "Can I give you a piece of **advice**?" },
    "afraid": { "m": ["korkmuş", "korkan"], "tr": "Karanlıktan **korkuyor** musun?", "ex": "Are you **afraid** of the dark?" },
    "after": { "m": ["sonra"], "tr": "Okuldan **sonra** görüşürüz.", "ex": "See you **after** school." },
    "afternoon": { "m": ["öğleden sonra"], "tr": "**Öğleden sonra** toplantım var.", "ex": "I have a meeting in the **afternoon**." },
    "again": { "m": ["tekrar", "yine"], "tr": "Lütfen **tekrar** söyle.", "ex": "Please say it **again**." },
    "age": { "m": ["yaş", "çağ"], "tr": "Onun **yaşı** kaç?", "ex": "What is her **age**?" },
    "ago": { "m": ["önce"], "tr": "İki yıl **önce** tanıştık.", "ex": "We met two years **ago**." },
    "agree": { "m": ["katılmak", "aynı fikirde olmak"], "tr": "Seninle **aynı fikirdeyim**.", "ex": "I **agree** with you." },
    "air": { "m": ["hava"], "tr": "Temiz **hava** almak için dışarı çıkalım.", "ex": "Let's go out for some fresh **air**." },
    "airport": { "m": ["havalimanı"], "tr": "Gelecek hafta **havalimanına** gideceğiz.", "ex": "We will go to the **airport** next week." },
    "all": { "m": ["tümü", "hepsi"], "tr": "**Hepsi** bu kadar mı?", "ex": "Is that **all**?" },
    "also": { "m": ["ayrıca", "de", "da"], "tr": "O **ayrıca** piyano çalabiliyor.", "ex": "She can **also** play the piano." },
    "always": { "m": ["her zaman", "daima"], "tr": "O **her zaman** dakiktir.", "ex": "He is **always** on time." },
    "amazing": { "m": ["şaşırtıcı", "harika"], "tr": "Manzara **harikaydı**.", "ex": "The view was **amazing**." },
    "and": { "m": ["ve"], "tr": "Siyah **ve** beyaz.", "ex": "Black **and** white." },
    "angry": { "m": ["kızgın", "öfkeli"], "tr": "Neden bana **kızgınsın**?", "ex": "Why are you **angry** with me?" },
    "animal": { "m": ["hayvan"], "tr": "Aslan vahşi bir **hayvandır**.", "ex": "The lion is a wild **animal**." },
    "answer": { "m": ["cevap", "yanıtlamak"], "tr": "Sorunun **cevabını** biliyor musun?", "ex": "Do you know the **answer** to the question?" },
    "any": { "m": ["herhangi", "hiç"], "tr": "**Hiç** paran var mı?", "ex": "Do you have **any** money?" },
    "anyone": { "m": ["herhangi biri", "kimse"], "tr": "Evde **kimse** var mı?", "ex": "Is there **anyone** home?" },
    
    # A2
    "ability": { "m": ["yetenek", "kabiliyet"], "tr": "Bu iş için özel **yeteneklere** ihtiyacın var.", "ex": "You need special **abilities** for this job." },
    "able": { "m": ["yapabilen"], "tr": "Yüz**ebilir** misin?", "ex": "Are you **able** to swim?" },
    "abroad": { "m": ["yurt dışı"], "tr": "Gelecek yıl **yurt dışına** gidecek.", "ex": "He will go **abroad** next year." },
    "accept": { "m": ["kabul etmek"], "tr": "Özrünü **kabul ediyorum**.", "ex": "I **accept** your apology." },
    "accident": { "m": ["kaza"], "tr": "Dün bir trafik **kazası** gördüm.", "ex": "I saw a car **accident** yesterday." },
    "according to": { "m": ["-e göre"], "tr": "Hava durumuna **göre** yarın yağmurlu.", "ex": "It starts to rain tomorrow, **according to** the weather forecast." },
    "achieve": { "m": ["başarmak", "ulaşmak"], "tr": "Hedeflerine **ulaşmak** için çok çalıştı.", "ex": "He worked hard to **achieve** his goals." },
    "active": { "m": ["aktif", "faal"], "tr": "O çok **aktif** bir çocuktur.", "ex": "He is a very **active** child." },
    "actually": { "m": ["aslında", "gerçekten"], "tr": "**Aslında** o kadar da zor değil.", "ex": "**Actually**, it's not that hard." },
    "adult": { "m": ["yetişkin"], "tr": "Bu kitabı **yetişkinler** okumalı.", "ex": "This book is for **adults**." },
    "advantage": { "m": ["avantaj", "yarar"], "tr": "Bunun en büyük **avantajı** hızdır.", "ex": "The main **advantage** is speed." },
    "adventure": { "m": ["macera"], "tr": "Hayat büyük bir **maceradır**.", "ex": "Life is a big **adventure**." },
    "advertise": { "m": ["reklam yapmak"], "tr": "Ürünü internette **reklam yapıyorlar**.", "ex": "They **advertise** the product online." },
    
    # B1
    "absolutely": { "m": ["kesinlikle"], "tr": "**Kesinlikle** haklısın.", "ex": "You are **absolutely** right." },
    "academic": { "m": ["akademik"], "tr": "Onun **akademik** başarısı yüksek.", "ex": "His **academic** success is high." },
    "access": { "m": ["erişim", "erişmek"], "tr": "Bu dosyaya **erişimim** yok.", "ex": "I don't have **access** to this file." },
    "accommodation": { "m": ["konaklama", "kalacak yer"], "tr": "Tatil için **kalacak yer** ayarladın mı?", "ex": "Did you book **accommodation** for the holiday?" },
    "account": { "m": ["hesap"], "tr": "Banka **hesabımda** para yok.", "ex": "I have no money in my bank **account**." },
    "achievement": { "m": ["başarı"], "tr": "Bu, onun için büyük bir **başarıydı**.", "ex": "This was a great **achievement** for her." },
    "act": { "m": ["davranmak", "hareket etmek"], "tr": "Lütfen yaşına göre **davran**.", "ex": "Please **act** your age." },
    "admit": { "m": ["itiraf etmek", "kabul etmek"], "tr": "Hatayı **kabul etti**.", "ex": "He **admitted** the mistake." },

    # B2
    "abandon": { "m": ["terk etmek", "vazgeçmek"], "tr": "Projeden **vazgeçmek** zorunda kaldılar.", "ex": "They had to **abandon** the project." },
    "absolute": { "m": ["mutlak", "kesin"], "tr": "Ona **mutlak** güvenim var.", "ex": "I have **absolute** trust in him." },
    "absorb": { "m": ["emmek", "kavramak"], "tr": "Sünger suyu **emer**.", "ex": "The sponge **absorbs** water." },
    "abstract": { "m": ["soyut", "özet"], "tr": "Bu **soyut** bir kavram.", "ex": "This is an **abstract** concept." },
    "abuse": { "m": ["istismar", "kötüye kullanım"], "tr": "Gücünü **kötüye kullanmamalısın**.", "ex": "You should not **abuse** your power." },

    # C1
    "abolish": { "m": ["yürürlükten kaldırmak"], "tr": "Hükümet vergiyi **kaldırmayı** planlıyor.", "ex": "The government plans to **abolish** the tax." },
    "abortion": { "m": ["kürtaj"], "tr": "Bu ülkede **kürtaj** yasaldır.", "ex": "**Abortion** is legal in this country." },
    "absence": { "m": ["yokluk", "devamsızlık"], "tr": "Onun **yokluğunda** işleri ben devraldım.", "ex": "I took over in his **absence**." },
    "absent": { "m": ["yok", "eksik"], "tr": "Dün okulda **yoktu**.", "ex": "He was **absent** from school yesterday." },
    "absurd": { "m": ["saçma", "absürt"], "tr": "Bu tamamen **saçma** bir fikir.", "ex": "That is a completely **absurd** idea." }
}

def enrich():
    file_path = "dictionary.json"
    packs = [
        "tools/sentence_pack_v1.json", 
        "tools/sentence_pack_v2_bc.json", 
        "tools/sentence_pack_v3_def.json", 
        "tools/sentence_pack_v4_ghi.json",
        "tools/sentence_pack_v5_jklm.json",
        "tools/sentence_pack_v6_nopqr.json",
        "tools/sentence_pack_v7_stuvwxyz.json",
        "tools/sentence_pack_level_b1.json",
        "tools/sentence_pack_level_b2.json",
        "tools/sentence_pack_level_c1.json",
        "tools/sentence_pack_extra_1.json",
        "tools/sentence_pack_extra_2.json",
        "tools/sentence_pack_extra_3.json",
        "tools/sentence_pack_extra_4.json",
        "tools/sentence_pack_extra_5.json",
        "tools/sentence_pack_extra_6.json",
        "tools/sentence_pack_extra_7.json",
        "tools/sentence_pack_extra_8.json",
        "tools/sentence_pack_extra_9.json",
        "tools/sentence_pack_extra_10.json",
        "tools/sentence_pack_extra_11.json",
        "tools/sentence_pack_extra_12.json",
        "tools/sentence_pack_extra_13.json",
        "tools/sentence_pack_extra_14.json",
        "tools/sentence_pack_extra_15.json",
        "tools/sentence_pack_extra_16.json",
        "tools/sentence_pack_extra_17.json",
        "tools/sentence_pack_extra_18.json",
        "tools/sentence_pack_extra_19.json",
        "tools/sentence_pack_extra_20.json",
        "tools/sentence_pack_extra_21.json",
        "tools/sentence_pack_extra_22.json",
        "tools/sentence_pack_extra_23.json",
        "tools/sentence_pack_extra_24.json",
        "tools/sentence_pack_extra_25.json",
        "tools/sentence_pack_extra_26.json",
        "tools/sentence_pack_extra_27.json",
        "tools/sentence_pack_extra_28.json",
        "tools/sentence_pack_extra_29.json",
        "tools/sentence_pack_extra_30.json",
        "tools/sentence_pack_extra_31.json",
        "tools/sentence_pack_extra_32.json",
        "tools/sentence_pack_extra_33.json",
        "tools/sentence_pack_extra_34.json",
        "tools/sentence_pack_extra_35.json"
    ]

    if not os.path.exists(file_path):
        print("Dictionary file not found.")
        return

    # Load All Packets
    ALL_SOURCES = ENRICHMENT_DATA.copy()
    
    for pack_path in packs:
        if os.path.exists(pack_path):
            try:
                with open(pack_path, 'r', encoding='utf-8') as f:
                    extra = json.load(f)
                    ALL_SOURCES.update(extra)
                print(f"Loaded {pack_path} with {len(extra)} entries.")
            except Exception as e:
                print(f"Error loading {pack_path}: {e}")

    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        enriched_count = 0
        
        # ALL_SOURCES is already populated with ENRICHMENT_DATA and packs
        
        for item in data:
            w = item.get('w', '').lower()
            if w in ALL_SOURCES:
                rich_info = ALL_SOURCES[w]
                
                # Update Missing 2nd/3rd Meanings (if available in source)
                if 'm' in rich_info:
                    item['m'] = rich_info['m']
                
                # Update Missing Example
                if not item.get('ex') or item['ex'] == "":
                    if 'ex' in rich_info: item['ex'] = rich_info['ex']
                    
                # Update Missing Translation
                if not item.get('tr') or item['tr'] == "":
                    if 'tr' in rich_info: item['tr'] = rich_info['tr']
                
                enriched_count += 1
        
        # Save back
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            
        print(f"SUCCESS: Enriched {enriched_count} words with high-quality data.")

    except Exception as e:
        print(f"Error enriching: {e}")

if __name__ == "__main__":
    enrich()
