# NTHP Preparation — Bug Fixes (v2)

## New in this update: Weekly Test & Practice Drills no longer repeat
You reported that every week's test and every drill showed the same 30
questions. The cause: the question bank had only 30 raw MCQs total, and
since each test needs exactly 30, there was never enough content for any
variety — every test was mathematically forced to reuse all 30, just
reshuffled.

Fixed by:
- Expanding the question bank from 30 to **145 unique questions** (115
  newly written, covering prepositions, tenses, subject-verb agreement,
  synonyms, antonyms, analogies, active/passive voice, vocabulary meanings,
  and Pakistan general knowledge).
- Each of the 4 weeks now gets its own dedicated 30-question block —
  confirmed zero overlap between any two weeks.
- Each of the 5 Practice Drills also gets its own dedicated block, offset
  from the weekly blocks — confirmed zero overlap between any two drills.

## Also included from the previous fix
- Printed Study Notes no longer repeat page 1 / drop questions 6-30 (a CSS
  trap in the print popup was the cause).
- Printed notes now show only the language actually selected (English/
  Urdu/Sindhi), not Urdu automatically every time.
- Sign-in switched from Mobile Number to Full Name + Password (mobile
  kept as a separate, clearly labeled contact field) — fixes duplicate
  accounts caused by inconsistently typed phone numbers.
- Dashboard now shows/lets you copy or change each candidate's own
  password, and has a Delete Account button.

## How to publish
Upload `index.html` and `sw.js` together, side by side — same filenames,
so this replaces your current version directly.

## Worth testing
- Open Week 1's test, then Week 2's — confirm the questions are different.
- Try Practice Drill 1 and Drill 2 back to back — confirm they differ too.
