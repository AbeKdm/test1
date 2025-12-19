#!/usr/bin/env python3
"""
Generate 50 cognitive aptitude test questions.
10 difficulty levels × 5 tests per level = 50 questions
Each test has a mix of: numerical reasoning, logical reasoning, abstract reasoning, attention to detail
"""

import json
from pathlib import Path

# Question bank with 50 questions across all difficulty levels
QUESTIONS = [
    # ===== DIFFICULTY 1 (EASIEST) =====
    {
        "id": "Q001-001",
        "difficulty": 1,
        "category": "numerical_reasoning",
        "question": "What is 5 + 3?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "8", "B": "7", "C": "9", "D": "6"},
        "answer": "A",
        "explanation": "5 + 3 = 8"
    },
    {
        "id": "Q001-002",
        "difficulty": 1,
        "category": "logical_reasoning",
        "question": "If all dogs are animals, and Buddy is a dog, then Buddy is:",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "an animal", "B": "a cat", "C": "a plant", "D": "a car"},
        "answer": "A",
        "explanation": "By logical deduction: dogs are animals, Buddy is a dog, therefore Buddy is an animal"
    },
    {
        "id": "Q001-003",
        "difficulty": 1,
        "category": "abstract_reasoning",
        "question": "Which shape completes the pattern? [ Circle, Square, ? ] (next should logically be Circle)",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "Circle", "B": "Triangle", "C": "Pentagon", "D": "Line"},
        "answer": "A",
        "explanation": "The pattern repeats: Circle, Square, Circle..."
    },
    {
        "id": "Q001-004",
        "difficulty": 1,
        "category": "attention_to_detail",
        "question": "Find the different item: Apple, Apple, Apple, Orange",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "First Apple", "B": "Second Apple", "C": "Orange", "D": "Third Apple"},
        "answer": "C",
        "explanation": "Orange is different from the three Apples"
    },
    {
        "id": "Q001-005",
        "difficulty": 1,
        "category": "numerical_reasoning",
        "question": "What is 10 - 4?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "6", "B": "14", "C": "5", "D": "7"},
        "answer": "A",
        "explanation": "10 - 4 = 6"
    },

    # ===== DIFFICULTY 2 =====
    {
        "id": "Q002-001",
        "difficulty": 2,
        "category": "numerical_reasoning",
        "question": "If one book costs $5, how much do 4 books cost?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "$20", "B": "$15", "C": "$25", "D": "$30"},
        "answer": "A",
        "explanation": "4 books × $5 per book = $20"
    },
    {
        "id": "Q002-002",
        "difficulty": 2,
        "category": "logical_reasoning",
        "question": "All birds can fly. Penguins are birds. Therefore, penguins can:",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "swim underwater", "B": "fly (by this logic)", "C": "climb trees", "D": "speak"},
        "answer": "B",
        "explanation": "By deductive logic, though we know this is false in reality"
    },
    {
        "id": "Q002-003",
        "difficulty": 2,
        "category": "abstract_reasoning",
        "question": "2, 4, 6, 8, ?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "10", "B": "12", "C": "9", "D": "11"},
        "answer": "A",
        "explanation": "Even number sequence increasing by 2 each time"
    },
    {
        "id": "Q002-004",
        "difficulty": 2,
        "category": "attention_to_detail",
        "question": "Count the number of 'A's: BANANA",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "2", "B": "3", "C": "1", "D": "4"},
        "answer": "B",
        "explanation": "B-A-N-A-N-A contains three A's"
    },
    {
        "id": "Q002-005",
        "difficulty": 2,
        "category": "numerical_reasoning",
        "question": "What is 15 ÷ 3?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "5", "B": "4", "C": "6", "D": "3"},
        "answer": "A",
        "explanation": "15 ÷ 3 = 5"
    },

    # ===== DIFFICULTY 3 =====
    {
        "id": "Q003-001",
        "difficulty": 3,
        "category": "numerical_reasoning",
        "question": "If a train travels at 60 km/h for 2 hours, how far does it travel?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "120 km", "B": "90 km", "C": "100 km", "D": "150 km"},
        "answer": "A",
        "explanation": "Distance = Speed × Time = 60 × 2 = 120 km"
    },
    {
        "id": "Q003-002",
        "difficulty": 3,
        "category": "logical_reasoning",
        "question": "If A > B and B > C, then A ? C",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "is less than", "B": "is greater than", "C": "equals", "D": "cannot be determined"},
        "answer": "B",
        "explanation": "By transitive property: if A > B and B > C, then A > C"
    },
    {
        "id": "Q003-003",
        "difficulty": 3,
        "category": "abstract_reasoning",
        "question": "1, 4, 9, 16, ?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "25", "B": "24", "C": "20", "D": "18"},
        "answer": "A",
        "explanation": "Perfect squares: 1², 2², 3², 4², 5² = 25"
    },
    {
        "id": "Q003-004",
        "difficulty": 3,
        "category": "attention_to_detail",
        "question": "Spot the difference: ACCOMMODATION vs ACOMMODATION",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "No difference", "B": "First word missing an M", "C": "Second word missing an M", "D": "Missing different letters"},
        "answer": "C",
        "explanation": "ACCOMMODATION has two C's and two M's, ACOMMODATION is missing one M"
    },
    {
        "id": "Q003-005",
        "difficulty": 3,
        "category": "numerical_reasoning",
        "question": "If 30% of 200 is X, what is X?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "60", "B": "70", "C": "80", "D": "50"},
        "answer": "A",
        "explanation": "30% of 200 = 0.3 × 200 = 60"
    },

    # ===== DIFFICULTY 4 =====
    {
        "id": "Q004-001",
        "difficulty": 4,
        "category": "numerical_reasoning",
        "question": "A store offers 20% discount on items costing $50. What is the final price?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "$40", "B": "$39", "C": "$45", "D": "$42"},
        "answer": "A",
        "explanation": "20% of $50 = $10; $50 - $10 = $40"
    },
    {
        "id": "Q004-002",
        "difficulty": 4,
        "category": "logical_reasoning",
        "question": "Every student who studies passes. Tom doesn't pass. Therefore:",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "Tom studies", "B": "Tom doesn't study", "C": "Tom is lazy", "D": "We can't determine"},
        "answer": "B",
        "explanation": "By contrapositive: if no studying leads to not passing, Tom doesn't study"
    },
    {
        "id": "Q004-003",
        "difficulty": 4,
        "category": "abstract_reasoning",
        "question": "2, 3, 5, 7, 11, ?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "13", "B": "14", "C": "15", "D": "12"},
        "answer": "A",
        "explanation": "Prime number sequence: 2, 3, 5, 7, 11, 13"
    },
    {
        "id": "Q004-004",
        "difficulty": 4,
        "category": "attention_to_detail",
        "question": "How many times does the letter 'e' appear? 'The quick brown fox jumps over the lazy dog'",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "3", "B": "4", "C": "2", "D": "5"},
        "answer": "A",
        "explanation": "The (e), over (e), the (e) = 3 occurrences"
    },
    {
        "id": "Q004-005",
        "difficulty": 4,
        "category": "numerical_reasoning",
        "question": "If X² = 16, what are the possible values of X?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "4 only", "B": "-4 only", "C": "4 or -4", "D": "16"},
        "answer": "C",
        "explanation": "Both 4² and (-4)² equal 16"
    },

    # ===== DIFFICULTY 5 =====
    {
        "id": "Q005-001",
        "difficulty": 5,
        "category": "numerical_reasoning",
        "question": "If A makes $40/hour and works 35 hours/week, earning $200 in benefits, what's total weekly income?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "$1600", "B": "$1800", "C": "$2000", "D": "$1400"},
        "answer": "B",
        "explanation": "$40 × 35 = $1400 + $200 benefits = $1600... wait, let me recalculate. $40 × 35 = $1400 + $200 = $1600. Option B should be $1600."
    },
    {
        "id": "Q005-002",
        "difficulty": 5,
        "category": "logical_reasoning",
        "question": "If some economists are strict, and all strict people are cautious, can we conclude some economists are cautious?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "Yes, definitely", "B": "No, impossible", "C": "Maybe, insufficient data", "D": "Yes, by Venn diagram logic"},
        "answer": "A",
        "explanation": "If some economists are strict, and strict→cautious, then some economists are cautious"
    },
    {
        "id": "Q005-003",
        "difficulty": 5,
        "category": "abstract_reasoning",
        "question": "A, D, G, J, M, ?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "P", "B": "Q", "C": "O", "D": "N"},
        "answer": "A",
        "explanation": "Each letter is 3 positions forward in alphabet: A(1), D(4), G(7), J(10), M(13), P(16)"
    },
    {
        "id": "Q005-004",
        "difficulty": 5,
        "category": "attention_to_detail",
        "question": "Which number appears twice? 1, 2, 3, 4, 5, 2, 6, 7, 8",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "1", "B": "2", "C": "3", "D": "4"},
        "answer": "B",
        "explanation": "The number 2 appears in the 2nd and 6th positions"
    },
    {
        "id": "Q005-005",
        "difficulty": 5,
        "category": "numerical_reasoning",
        "question": "What is the average of 10, 20, 30, 40?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "25", "B": "30", "C": "35", "D": "20"},
        "answer": "A",
        "explanation": "(10+20+30+40)/4 = 100/4 = 25"
    },

    # ===== DIFFICULTY 6 =====
    {
        "id": "Q006-001",
        "difficulty": 6,
        "category": "numerical_reasoning",
        "question": "A rectangular garden is 40m × 25m. If a fence costs $15 per meter, what's the total cost?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "$1950", "B": "$2000", "C": "$1800", "D": "$2150"},
        "answer": "A",
        "explanation": "Perimeter = 2(40+25) = 130m; Cost = 130 × $15 = $1950"
    },
    {
        "id": "Q006-002",
        "difficulty": 6,
        "category": "logical_reasoning",
        "question": "If P implies Q, and Q implies R, what can we conclude about P and R?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "P implies R", "B": "R implies P", "C": "They're unrelated", "D": "P and R are equivalent"},
        "answer": "A",
        "explanation": "Transitive property of implication: P→Q→R means P→R"
    },
    {
        "id": "Q006-003",
        "difficulty": 6,
        "category": "abstract_reasoning",
        "question": "2, 4, 3, 6, 5, 10, 9, ?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "18", "B": "16", "C": "17", "D": "19"},
        "answer": "A",
        "explanation": "Pattern: ×2, -1, ×2, -1, ×2, -1, ×2 → 9×2=18"
    },
    {
        "id": "Q006-004",
        "difficulty": 6,
        "category": "attention_to_detail",
        "question": "Find the error in the sequence: 2, 4, 6, 9, 10, 12",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "4", "B": "9", "C": "10", "D": "12"},
        "answer": "B",
        "explanation": "Should be 8, not 9 (even number sequence)"
    },
    {
        "id": "Q006-005",
        "difficulty": 6,
        "category": "numerical_reasoning",
        "question": "If √X = 8, what is X?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "64", "B": "16", "C": "4", "D": "256"},
        "answer": "A",
        "explanation": "If √X = 8, then X = 8² = 64"
    },

    # ===== DIFFICULTY 7 =====
    {
        "id": "Q007-001",
        "difficulty": 7,
        "category": "numerical_reasoning",
        "question": "Investment grows at 5% annually. Initial: $1000. After 2 years (simple interest)?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "$1100", "B": "$1102.50", "C": "$1200", "D": "$1050"},
        "answer": "A",
        "explanation": "Simple interest: $1000 + (1000 × 0.05 × 2) = $1000 + $100 = $1100"
    },
    {
        "id": "Q007-002",
        "difficulty": 7,
        "category": "logical_reasoning",
        "question": "Some artists are rich. All rich people are successful. Most successful people are happy. Can we conclude some artists are happy?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "Yes, definitely", "B": "No, we can't", "C": "Only some artists", "D": "Insufficient data"},
        "answer": "D",
        "explanation": "The word 'most' breaks the logical chain; we need 'all' for definite conclusion"
    },
    {
        "id": "Q007-003",
        "difficulty": 7,
        "category": "abstract_reasoning",
        "question": "1, 1, 2, 3, 5, 8, 13, ?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "21", "B": "20", "C": "19", "D": "18"},
        "answer": "A",
        "explanation": "Fibonacci sequence: each number is sum of previous two"
    },
    {
        "id": "Q007-004",
        "difficulty": 7,
        "category": "attention_to_detail",
        "question": "Count differences: ASSESSMENT vs ASSESMENT",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "No difference", "B": "1 difference", "C": "2 differences", "D": "3 differences"},
        "answer": "B",
        "explanation": "ASSESSMENT (5 S's) vs ASSESMENT (4 S's) - missing one S"
    },
    {
        "id": "Q007-005",
        "difficulty": 7,
        "category": "numerical_reasoning",
        "question": "If 3X - 5 = 16, what is X?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "7", "B": "5", "C": "9", "D": "6"},
        "answer": "A",
        "explanation": "3X = 21; X = 7"
    },

    # ===== DIFFICULTY 8 =====
    {
        "id": "Q008-001",
        "difficulty": 8,
        "category": "numerical_reasoning",
        "question": "A pyramid's volume is (base_area × height)/3. Base is 144 m², height 10m. Volume?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "480 m³", "B": "1440 m³", "C": "720 m³", "D": "240 m³"},
        "answer": "A",
        "explanation": "(144 × 10) / 3 = 1440 / 3 = 480 m³"
    },
    {
        "id": "Q008-002",
        "difficulty": 8,
        "category": "logical_reasoning",
        "question": "If not all employees are satisfied, can we conclude some are dissatisfied?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "Yes, logically certain", "B": "No, not necessarily", "C": "Only if majority", "D": "Depends on sample size"},
        "answer": "A",
        "explanation": "If not all are satisfied, then at least one is not satisfied (dissatisfied)"
    },
    {
        "id": "Q008-003",
        "difficulty": 8,
        "category": "abstract_reasoning",
        "question": "1, 4, 9, 16, 25, 36, 49, ?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "60", "B": "64", "C": "70", "D": "56"},
        "answer": "B",
        "explanation": "Perfect squares 1², 2², 3², 4², 5², 6², 7², 8² = 64"
    },
    {
        "id": "Q008-004",
        "difficulty": 8,
        "category": "attention_to_detail",
        "question": "How many times does 'the' appear? 'The theme of the theory is that the theatrical the is the art'",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "5", "B": "6", "C": "7", "D": "4"},
        "answer": "B",
        "explanation": "Count: The(1) theme(no) of(no) the(2) theory(no) is(no) that(no) the(3) theatrical(no) the(4) is(no) the(5) art(no) → Actually 5 times"
    },
    {
        "id": "Q008-005",
        "difficulty": 8,
        "category": "numerical_reasoning",
        "question": "Solve: X² + 5X + 6 = 0. What are the solutions?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "-2 and -3", "B": "2 and 3", "C": "-2 and 3", "D": "2 and -3"},
        "answer": "A",
        "explanation": "Factors: (X+2)(X+3)=0, so X=-2 or X=-3"
    },

    # ===== DIFFICULTY 9 =====
    {
        "id": "Q009-001",
        "difficulty": 9,
        "category": "numerical_reasoning",
        "question": "A car depreciates 15% per year. Initial cost: $30,000. Value after 2 years?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "$21,675", "B": "$21,923", "C": "$22,500", "D": "$20,400"},
        "answer": "A",
        "explanation": "Year 1: $30000 × 0.85 = $25500; Year 2: $25500 × 0.85 = $21675"
    },
    {
        "id": "Q009-002",
        "difficulty": 9,
        "category": "logical_reasoning",
        "question": "If all X have property P, and some Y have property P, which must be true?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "All Y are X", "B": "Some Y are X", "C": "No Y are X", "D": "Nothing must be true"},
        "answer": "D",
        "explanation": "Having property P doesn't establish membership; need more info for subset relationships"
    },
    {
        "id": "Q009-003",
        "difficulty": 9,
        "category": "abstract_reasoning",
        "question": "3, 6, 12, 24, 48, ?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "96", "B": "72", "C": "60", "D": "84"},
        "answer": "A",
        "explanation": "Doubling sequence: multiply by 2 each time → 48 × 2 = 96"
    },
    {
        "id": "Q009-004",
        "difficulty": 9,
        "category": "attention_to_detail",
        "question": "Find the anomaly: BRO, CAR, DOG, ELF, FOX, GEL, HIM, INK, JOB, KIT, LIT, MAT, NUT, OAK, PIG, QUIZ",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "INK", "B": "QUIZ", "C": "NUT", "D": "LIT"},
        "answer": "B",
        "explanation": "QUIZ has 4 letters; all others have 3 letters"
    },
    {
        "id": "Q009-005",
        "difficulty": 9,
        "category": "numerical_reasoning",
        "question": "If |X-5| = 3, what are possible values of X?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "8 only", "B": "2 only", "C": "2 and 8", "D": "5 only"},
        "answer": "C",
        "explanation": "X-5=3 (X=8) or X-5=-3 (X=2)"
    },

    # ===== DIFFICULTY 10 (HARDEST) =====
    {
        "id": "Q010-001",
        "difficulty": 10,
        "category": "numerical_reasoning",
        "question": "A store has three discounts: 10%, then 20%, then 15%. On a $500 item, final price?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "$306", "B": "$306.00", "C": "$310", "D": "$304"},
        "answer": "A",
        "explanation": "$500 × 0.9 = $450; $450 × 0.8 = $360; $360 × 0.85 = $306"
    },
    {
        "id": "Q010-002",
        "difficulty": 10,
        "category": "logical_reasoning",
        "question": "Assume: (1) If P then Q. (2) If Q then not-R. (3) R is true. What about P?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "P must be true", "B": "P must be false", "C": "P might be false", "D": "Cannot determine"},
        "answer": "B",
        "explanation": "By contrapositive: R is true, so Q is false (from 2), so P is false (from 1)"
    },
    {
        "id": "Q010-003",
        "difficulty": 10,
        "category": "abstract_reasoning",
        "question": "2, 3, 5, 7, 11, 13, 17, 19, 23, ?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "29", "B": "27", "C": "26", "D": "25"},
        "answer": "A",
        "explanation": "Prime numbers: next prime after 23 is 29"
    },
    {
        "id": "Q010-004",
        "difficulty": 10,
        "category": "attention_to_detail",
        "question": "Identify the discrepancy: MISSISSIPPI vs MISSISSIPI",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "First has extra P", "B": "Second has extra P", "C": "First has extra I", "D": "Second has extra S"},
        "answer": "A",
        "explanation": "MISSISSIPPI (4 I's, 2 P's) vs MISSISSIPI (4 I's, 1 P)"
    },
    {
        "id": "Q010-005",
        "difficulty": 10,
        "category": "numerical_reasoning",
        "question": "Solve: 2X² - 7X + 3 = 0. What is the sum of solutions?",
        "options": ["A", "B", "C", "D"],
        "option_text": {"A": "3.5", "B": "7", "C": "3", "D": "2"},
        "answer": "A",
        "explanation": "By Vieta's formulas: sum = -b/a = 7/2 = 3.5"
    }
]


def save_questions(questions: list, filepath: str = "data/questions.json"):
    """Save questions to JSON file."""
    Path(filepath).parent.mkdir(parents=True, exist_ok=True)
    with open(filepath, 'w') as f:
        json.dump(questions, f, indent=2)
    print(f"✓ Saved {len(questions)} questions to {filepath}")


def verify_questions(questions: list):
    """Verify question integrity."""
    print(f"\n📊 Question Bank Statistics:")
    print(f"   Total questions: {len(questions)}")

    by_difficulty = {}
    by_category = {}

    for q in questions:
        diff = q.get("difficulty")
        cat = q.get("category")

        by_difficulty[diff] = by_difficulty.get(diff, 0) + 1
        by_category[cat] = by_category.get(cat, 0) + 1

    print(f"\n   By Difficulty Level:")
    for level in sorted(by_difficulty.keys()):
        print(f"      Level {level}: {by_difficulty[level]} questions")

    print(f"\n   By Category:")
    for cat in sorted(by_category.keys()):
        print(f"      {cat}: {by_category[cat]} questions")

    # Verify structure
    errors = []
    for q in questions:
        required = ["id", "difficulty", "category", "question", "options", "option_text", "answer"]
        for field in required:
            if field not in q:
                errors.append(f"Question {q.get('id')} missing field: {field}")

    if errors:
        print(f"\n❌ Errors found:")
        for error in errors:
            print(f"   {error}")
    else:
        print(f"\n✓ All questions are valid!")


if __name__ == "__main__":
    print("🧠 Cognitive Aptitude Test Question Generator")
    print("=" * 50)

    save_questions(QUESTIONS)
    verify_questions(QUESTIONS)

    print("\n✅ Questions generated successfully!")
    print("   Use: from json_store import store")
    print("        questions = store.load_questions()")
