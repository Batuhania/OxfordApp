#!/usr/bin/env python3
"""
YDS Exam Parser — Extracts questions from 27 YDS exam TXT files
Output: yds_exam_bank.js (JavaScript module)
"""

import os
import re
import json
import sys

TXT_DIR = os.path.join(os.path.dirname(__file__), '..', 'YDS_Cikmis_Sorular', 'TXT')
OUTPUT_FILE = os.path.join(os.path.dirname(__file__), '..', 'js', 'yds_exam_bank.js')

# YDS question type mapping by question number
def get_question_type(qnum):
    if 1 <= qnum <= 6:
        return "vocabulary"
    elif 7 <= qnum <= 16:
        return "grammar"  # tense, preposition, connector mixed
    elif 17 <= qnum <= 21:
        return "cloze1"
    elif 22 <= qnum <= 26:
        return "cloze2"
    elif 27 <= qnum <= 36:
        return "completion"
    elif 37 <= qnum <= 42:
        return "translation"
    elif 43 <= qnum <= 62:
        return "reading"
    elif 63 <= qnum <= 67:
        return "dialogue"
    elif 68 <= qnum <= 71:
        return "rephrasing"
    elif 72 <= qnum <= 75:
        return "paragraph_completion"
    elif 76 <= qnum <= 80:
        return "irrelevant_sentence"
    return "unknown"

def get_subtype(qnum):
    """More specific subtype for grammar questions"""
    if 7 <= qnum <= 8:
        return "tense"
    elif 9 <= qnum <= 11:
        return "preposition"
    elif 12 <= qnum <= 16:
        return "connector"
    return None

def parse_answer_key(text):
    """Extract answer key from the end of the file"""
    answers = {}
    # Pattern: "1.   C" or "1. C"
    pattern = r'(\d+)\.\s+([A-E])'
    matches = re.findall(pattern, text)
    for m in matches:
        qnum = int(m[0])
        if 1 <= qnum <= 80:
            answers[qnum] = m[1]
    return answers

def extract_exam_name(text):
    """Extract exam name from first line"""
    match = re.search(r'SINAV:\s*(.+)', text)
    if match:
        return match.group(1).strip()
    # Fallback
    match = re.search(r'YDS\s+(\d{4})\s*(.*?)(?:İNGİLİZCE|$)', text, re.IGNORECASE)
    if match:
        return f"YDS {match.group(1)} {match.group(2).strip()}"
    return "YDS Unknown"

def clean_text(text):
    """Remove noise from OCR text"""
    # Remove page markers
    text = re.sub(r'={10,}', '', text)
    text = re.sub(r'SAYFA\s+\d+', '', text)
    text = re.sub(r'Diğer sayfaya geçiniz\.?', '', text)
    text = re.sub(r'Go on to the next page\.?', '', text)
    text = re.sub(r'END OF THE TEST\.?', '', text)
    text = re.sub(r'CHECK YOUR ANSWERS\.?', '', text)
    text = re.sub(r'ÖSYM', '', text)
    text = re.sub(r'Ö\s+S\s+Y\s+M', '', text)
    text = re.sub(r'Bu soruların telif hakları.*?kullanılamaz\.?\s*', '', text, flags=re.DOTALL)
    text = re.sub(r'Bu testlerin her hakkı.*?sayılır\.?\s*', '', text, flags=re.DOTALL)
    text = re.sub(r'T\.C\.\s*Ölçme.*', '', text)
    text = re.sub(r'YABANCI DİL BİLGİSİ', '', text)
    text = re.sub(r'SEVİYE TESPİT SINAVI', '', text)
    text = re.sub(r'\(YDS\)', '', text)
    text = re.sub(r'İNGİLİZCE', '', text)
    text = re.sub(r'TEST OF ENGLISH', '', text)
    text = re.sub(r'This test consists of \d+ questions\.?', '', text)
    text = re.sub(r'AÇIKLAMA[\s\S]*?sorudan başlayabilirsiniz\.[\s\S]*?belirtilmiştir\.', '', text)
    # Remove section headers (keep for reference but clean from content)
    text = re.sub(r'\d+-\d+:\s*For these questions.*?(?:\.|\n)', '', text)
    text = re.sub(r'\d+\.\s*-\s*\d+\.\s*sorularda.*?(?:\.|\n)', '', text)
    return text

def parse_file(filepath):
    """Parse a single YDS exam TXT file"""
    with open(filepath, 'r', encoding='utf-8') as f:
        raw_text = f.read()
    
    exam_name = extract_exam_name(raw_text)
    answers = parse_answer_key(raw_text)
    
    if not answers:
        print(f"  ⚠ No answer key found in {os.path.basename(filepath)}")
        return None
    
    # Find where answer key starts (to exclude it from question parsing)
    # Answer key typically starts after "SAYFA 3X" near the end
    answer_section_start = len(raw_text)
    # Find the pattern of sequential answers like "1.   C\n2.   D"
    answer_block_match = re.search(r'(?:TEST OF ENGLISH|CEVAP)\s*\n\s*1\.\s+[A-E]', raw_text)
    if answer_block_match:
        answer_section_start = answer_block_match.start()
    
    question_text = raw_text[:answer_section_start]
    cleaned = clean_text(question_text)
    
    # Parse questions - this is the tricky part due to OCR formatting
    questions = []
    
    # Split by page sections and process
    # The format has question stems followed by options, then question numbers with A) B) C) D) E)
    # We need to reconstruct them
    
    lines = cleaned.split('\n')
    lines = [l.strip() for l in lines if l.strip()]
    
    # Remove standalone numbers that are just page numbers
    lines = [l for l in lines if not re.match(r'^\d{1,2}$', l)]
    
    # Strategy: Find option labels (A) B) C) D) E)) and question numbers (1. 2. etc.)
    # The content between them forms stems and options
    
    # For each answer we have, try to build a minimal question record
    for qnum in sorted(answers.keys()):
        qtype = get_question_type(qnum)
        subtype = get_subtype(qnum)
        correct_letter = answers[qnum]
        correct_index = ord(correct_letter) - ord('A')
        
        questions.append({
            'exam': exam_name,
            'no': qnum,
            'type': qtype,
            'subtype': subtype,
            'correct': correct_index,
            'correctLetter': correct_letter
        })
    
    return {
        'exam': exam_name,
        'answers': answers,
        'questions': questions,
        'questionCount': len(questions)
    }

def generate_js_output(all_exams):
    """Generate the JavaScript output file"""
    
    # Collect all answer keys for drill mode
    answer_keys = []
    for exam_data in all_exams:
        if exam_data:
            answer_keys.append({
                'exam': exam_data['exam'],
                'answers': {str(k): v for k, v in exam_data['answers'].items()},
                'count': exam_data['questionCount']
            })
    
    js_content = f"""// === YDS GERÇEK ÇIKMIŞ SINAV CEVAP ANAHTARLARI ===
// 27 sınav, 2013-2025 arası, {sum(e['questionCount'] for e in all_exams if e)} soru
// Otomatik parse edilmiştir - {len([e for e in all_exams if e])} sınav başarıyla yüklendi

const YdsAnswerKeys = {json.dumps(answer_keys, ensure_ascii=False, indent=2)};

window.YdsAnswerKeys = YdsAnswerKeys;
"""
    
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    print(f"\n✅ Output written to {OUTPUT_FILE}")
    print(f"   {len(answer_keys)} exams, {sum(e['questionCount'] for e in all_exams if e)} total questions")

def main():
    print("🔍 YDS Exam Parser — Starting...")
    print(f"📁 Looking in: {TXT_DIR}\n")
    
    txt_files = sorted([f for f in os.listdir(TXT_DIR) if f.endswith('.txt')])
    print(f"📄 Found {len(txt_files)} TXT files\n")
    
    all_exams = []
    for filename in txt_files:
        filepath = os.path.join(TXT_DIR, filename)
        print(f"  📖 Parsing {filename}...", end=' ')
        result = parse_file(filepath)
        if result:
            print(f"✅ {result['questionCount']} questions, exam: {result['exam']}")
            all_exams.append(result)
        else:
            print("❌ Failed")
    
    generate_js_output(all_exams)

if __name__ == '__main__':
    main()
