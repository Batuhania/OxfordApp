#!/usr/bin/env python3
"""
YDS Soru Parser v3.0 — Temiz Çıkarım
OCR kaynaklı kirliliği temizleyerek soruları çıkarır.
Sadece TEMİZ soruları kabul eder.
"""
import os, re, json, glob

TXT_DIR = os.path.join(os.path.dirname(__file__), '..', 'YDS_Cikmis_Sorular', 'TXT')
OUT_FILE = os.path.join(os.path.dirname(__file__), '..', 'js', 'yds_questions_parsed.js')

def get_type(qnum):
    if 1 <= qnum <= 6: return 'vocabulary'
    if 7 <= qnum <= 8: return 'tense'
    if 9 <= qnum <= 11: return 'preposition'
    if 12 <= qnum <= 16: return 'connector'
    if 17 <= qnum <= 26: return 'cloze'
    if 27 <= qnum <= 36: return 'completion'
    if 37 <= qnum <= 42: return 'translation'
    if 43 <= qnum <= 62: return 'reading'
    if 63 <= qnum <= 67: return 'dialogue'
    if 68 <= qnum <= 71: return 'rephrasing'
    if 72 <= qnum <= 75: return 'paragraph_completion'
    if 76 <= qnum <= 80: return 'irrelevant'
    return 'unknown'

def parse_answer_key(content):
    """Son bölümdeki cevap anahtarını parse et"""
    answers = {}
    # Cevap anahtarı genellikle dosyanın sonundadır
    lines = content.split('\n')
    in_answer_section = False
    
    for line in lines:
        stripped = line.strip()
        # "1.   C" formatı
        m = re.match(r'^(\d+)\.\s+([A-E])\s*$', stripped)
        if m:
            qnum = int(m.group(1))
            answers[qnum] = ord(m.group(2)) - ord('A')
            in_answer_section = True
        
        # "DOĞRU CEVAP: A" formatı (2022+ sınavlar)
        m2 = re.match(r'DOĞRU\s+CEVAP:\s*([A-E])', stripped, re.IGNORECASE)
        if m2:
            pass  # Bu format soru numarası vermiyor, ayrı ele alınacak
    
    return answers

def is_junk_line(line):
    """Gereksiz satır mı?"""
    junk_patterns = [
        r'^SINAV:', r'^=+$', r'^\s*SAYFA\s+\d+', r'^T\.C\.\s',
        r'^Bu testlerin', r'^fotoğrafının', r'^testlerin hazırlanma',
        r'^YABANCI DİL', r'^SEVİYE TESPİT', r'^\(YDS\)', r'^\(20\d+-YDS',
        r'^İNGİLİZCE', r'^\d+\s+(NİSAN|MART|MAYIS|EKİM|KASIM|ARALIK|TEMMUZ|HAZİRAN|ŞUBAT|OCAK)',
        r'^ÖSYM$', r'^Ö\s*S\s*Y\s*M$', r'^Go on to the next', r'^Diğer sayfaya',
        r'^20\d+-YDS', r'^TEST OF ENGLISH', r'^This test consists',
        r'^Bu soruların telif', r'^hiçbir kişi',
        r'^DOĞRU CEVAP', r'^\d+$',  # Tek sayı satırları (sayfa numaraları)
    ]
    stripped = line.strip()
    if not stripped:
        return True
    for pat in junk_patterns:
        if re.match(pat, stripped, re.IGNORECASE):
            return True
    return False

def is_instruction_line(line):
    """Yönerge satırı mı? (1-6: For these questions...)"""
    stripped = line.strip()
    patterns = [
        r'^\d+[\s-]+\d+[\.:]\s*(For these|sorularda)',
        r'^\d+\.\s*-\s*\d+\.\s*(sorularda|For these)',
        r'^For these questions',
        r'^sorularda,\s*(cümlede|verilen|aşağıdaki)',
    ]
    for pat in patterns:
        if re.search(pat, stripped, re.IGNORECASE):
            return True
    return False

def is_question_number(line):
    """Soru numarası satırı mı? (1., 2., ..., 80.)"""
    return bool(re.match(r'^(\d{1,2})\.\s*$', line.strip()))

def is_option_letter(line):
    """Şık harfi mi? (A), B), ...)"""
    return bool(re.match(r'^[A-E]\)\s*$', line.strip()))

def get_question_number(line):
    m = re.match(r'^(\d{1,2})\.\s*$', line.strip())
    return int(m.group(1)) if m else None

def extract_clean(filepath):
    """Dosyadan temiz soru çıkar"""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    filename = os.path.basename(filepath)
    exam_name = filename.replace('.txt', '').replace('_', ' ')
    
    answers = parse_answer_key(content)
    if not answers:
        print(f"  UYARI: {filename} cevap anahtarı bulunamadı!")
        return []
    
    lines = content.split('\n')
    
    # Temizlenmiş satırlar — metin bloklarını takip et
    # Strateji: ---- içeren blokları soru kökü olarak al, sonraki 5 kısa satırı şık olarak al
    
    # Adım 1: junk satırları kaldır
    clean = []
    for line in lines:
        stripped = line.strip()
        if is_junk_line(stripped):
            clean.append(('SKIP', stripped))
        elif is_instruction_line(stripped):
            clean.append(('INSTR', stripped))
        elif is_question_number(stripped):
            clean.append(('QNUM', stripped))
        elif is_option_letter(stripped):
            clean.append(('OPT_LETTER', stripped))
        else:
            clean.append(('TEXT', stripped))
    
    # Adım 2: Soru blokları oluştur
    # Her soru: soru kökü (---- içeren veya ? ile biten metin) + 5 şık
    questions = []
    
    i = 0
    current_qnum = 0
    
    while i < len(clean):
        tag, text = clean[i]
        
        if tag == 'QNUM':
            num = get_question_number(text)
            if num:
                current_qnum = num
            i += 1
            continue
        
        if tag in ('SKIP', 'INSTR', 'OPT_LETTER'):
            i += 1
            continue
        
        # TEXT satırı — soru kökü parçası olabilir
        if tag == 'TEXT' and '----' in text:
            # Soru kökünü birleştir
            stem_parts = []
            
            # Geriye bak — önceki TEXT satırlarını dahil et
            j = i - 1
            lookback = []
            while j >= 0:
                ptag, ptext = clean[j]
                if ptag == 'TEXT' and len(ptext) > 10:
                    lookback.insert(0, ptext)
                    j -= 1
                else:
                    break
            
            stem_parts = lookback + [text]
            
            # İleriye bak — soru kökü devam ediyor olabilir
            k = i + 1
            while k < len(clean):
                ntag, ntext = clean[k]
                if ntag == 'TEXT' and '----' in ntext:
                    stem_parts.append(ntext)
                    k += 1
                elif ntag == 'TEXT' and len(ntext) > 50:
                    stem_parts.append(ntext)
                    k += 1
                else:
                    break
            
            stem = ' '.join(stem_parts).strip()
            
            # Türkçe yönerge metinlerini kökten temizle
            stem = re.sub(r'^.*?sorularda.*?bulunuz\.\s*', '', stem, flags=re.IGNORECASE)
            stem = re.sub(r'^.*?For these questions.*?\.\s*', '', stem, flags=re.IGNORECASE)
            
            # Şıkları topla
            opts = []
            opt_start = k
            while opt_start < len(clean) and len(opts) < 5:
                otag, otext = clean[opt_start]
                if otag == 'QNUM' or otag == 'INSTR':
                    break
                if otag == 'OPT_LETTER':
                    opt_start += 1
                    continue
                if otag == 'TEXT' and len(otext.strip()) > 0:
                    opts.append(otext.strip())
                    opt_start += 1
                elif otag == 'SKIP':
                    opt_start += 1
                else:
                    opt_start += 1
            
            # 5 şık bulunduysa ve doğru cevap varsa kaydet
            if len(opts) == 5 and current_qnum in answers:
                correct = answers[current_qnum]
                qtype = get_type(current_qnum)
                
                # Kalite kontrolü
                stem_clean = stem.strip()
                if len(stem_clean) > 20 and '----' in stem_clean:
                    # Şıkların makul uzunlukta olduğunu kontrol et
                    avg_opt_len = sum(len(o) for o in opts) / 5
                    if avg_opt_len > 2 and avg_opt_len < 500:
                        questions.append({
                            'type': qtype,
                            'stem': stem_clean,
                            'opts': opts,
                            'correct': correct,
                            'exam': exam_name,
                            'qnum': current_qnum
                        })
                
                current_qnum += 1
            
            i = opt_start
        else:
            i += 1
    
    return questions

def quality_filter(questions):
    """Son kalite kontrolü"""
    filtered = []
    seen_stems = set()
    
    for q in questions:
        stem = q['stem']
        
        # Çok kısa kökler
        if len(stem) < 25:
            continue
        
        # Tekrar eden kökler
        stem_key = stem[:80]
        if stem_key in seen_stems:
            continue
        seen_stems.add(stem_key)
        
        # Şıklar arasında çok uzun olanlar (paragraf parçası olabilir)
        max_opt = max(len(o) for o in q['opts'])
        if max_opt > 400:
            continue
        
        # Geçerli soru numarası
        if q['qnum'] < 1 or q['qnum'] > 80:
            continue
        
        filtered.append(q)
    
    return filtered

def main():
    all_questions = []
    txt_files = sorted(glob.glob(os.path.join(TXT_DIR, '*.txt')))
    
    print(f"=== YDS SORU PARSER v3.0 ===")
    print(f"Bulunan dosya: {len(txt_files)}\n")
    
    for filepath in txt_files:
        fn = os.path.basename(filepath)
        qs = extract_clean(filepath)
        print(f"  {fn}: {len(qs)} soru")
        all_questions.extend(qs)
    
    # Kalite filtresi
    before = len(all_questions)
    all_questions = quality_filter(all_questions)
    after = len(all_questions)
    
    print(f"\nHam: {before} → Filtrelenmiş: {after}")
    
    # Tip dağılımı
    types = {}
    for q in all_questions:
        t = q['type']
        types[t] = types.get(t, 0) + 1
    
    print("\nTip dağılımı:")
    for t in ['vocabulary', 'tense', 'preposition', 'connector', 'cloze', 'completion',
              'translation', 'reading', 'dialogue', 'rephrasing', 'paragraph_completion', 'irrelevant']:
        print(f"  {t}: {types.get(t, 0)}")
    
    print(f"\nTOPLAM: {after} soru")
    
    # JS çıktısı
    js = f"// === YDS GERÇEK ÇIKMIŞ SORULAR — {after} SORU ===\n"
    js += f"// 27 sınavdan parse edildi (2013—2025)\n"
    js += f"// Otomatik oluşturuldu: yds_full_parser.py v3.0\n\n"
    js += "const YdsParsedQuestions = " + json.dumps(all_questions, ensure_ascii=False, indent=1) + ";\n\n"
    js += "window.YdsParsedQuestions = YdsParsedQuestions;\n"
    
    with open(OUT_FILE, 'w', encoding='utf-8') as f:
        f.write(js)
    
    print(f"\nÇıktı: {OUT_FILE}")
    print(f"Dosya boyutu: {os.path.getsize(OUT_FILE) / 1024:.0f} KB")

if __name__ == '__main__':
    main()
