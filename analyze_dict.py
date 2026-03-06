
import json
from collections import Counter

def analyze_dictionary(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
    except Exception as e:
        print(f"Error loading file: {e}")
        return

    total_words = len(data)
    print(f"Total Words: {total_words}")
    print("-" * 30)

    # 1. Duplicate Check
    words = [item.get('w', '').lower() for item in data]
    word_counts = Counter(words)
    duplicates = [w for w, c in word_counts.items() if c > 1]
    
    if duplicates:
        print(f"FAILED: Found {len(duplicates)} duplicates. Examples: {duplicates[:5]}")
    else:
        print("PASS: No duplicate words found.")

    # 2. Meaning Analysis (Missing 2nd meanings)
    single_meaning_count = 0
    multi_meaning_count = 0
    missing_meanings = 0
    
    # Heuristic: Common verbs often have many meanings. Check if these are single-meaning.
    polysemy_candidates = ['run', 'set', 'go', 'take', 'play', 'get', 'turn', 'put']
    polysemy_warnings = []

    for item in data:
        meanings = item.get('m', [])
        if isinstance(meanings, str):
            # If it's a string, treats as 1 meaning (should ideally be list)
            single_meaning_count += 1
        elif isinstance(meanings, list):
            if len(meanings) == 0:
                missing_meanings += 1
            elif len(meanings) == 1:
                single_meaning_count += 1
            else:
                multi_meaning_count += 1
        
        w = item.get('w', '').lower()
        if w in polysemy_candidates:
            count = 1 if isinstance(meanings, str) else len(meanings)
            polysemy_warnings.append(f"{w}: {count} meaning(s)")

    print(f"Words with 1 meaning: {single_meaning_count} ({single_meaning_count/total_words*100:.1f}%)")
    print(f"Words with multiple definitions: {multi_meaning_count} ({multi_meaning_count/total_words*100:.1f}%)")
    
    if missing_meanings > 0:
        print(f"CRITICAL: {missing_meanings} words have NO definitions!")

    print("\nCheck on potentially rich words (Polysemy):")
    for p in polysemy_warnings:
        print(f"  - {p}")

    # 3. Data Integrity
    missing_example = 0
    missing_translation = 0
    invalid_level = 0
    accepted_levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

    for item in data:
        if not item.get('ex'): missing_example += 1
        if not item.get('tr'): missing_translation += 1
        if item.get('c') not in accepted_levels: invalid_level += 1

    print("\nData Integrity:")
    print(f"  - Missing Examples: {missing_example}")
    print(f"  - Missing Translations: {missing_translation}")
    print(f"  - Invalid CEFR Levels: {invalid_level}")

    print("-" * 30)

if __name__ == "__main__":
    analyze_dictionary("dictionary.json")
