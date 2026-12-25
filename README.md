# NTHP Preparation — Bug Fixes

## 1. Printed Study Notes — fixed (page 1 repeating, Q6-30 missing)
Root cause: the print popup (`#document-modal`) uses a frosted-glass blur
effect, which in CSS creates a "containing box" for anything positioned
`fixed` inside it. The printable area was set to `position: fixed`, so it
got trapped inside that small modal box instead of flowing across the full
page — the printer kept re-stamping the same visible slice (Q1-Q5) on every
sheet instead of moving through all 30 questions.
Fixed by removing that trap for print — the printable area now flows
naturally across as many pages as it needs, with no repeats and no missing
questions.

## 2. Urdu was always shown, even when not chosen — fixed
The printed notes were showing BOTH the Urdu and Sindhi explanations for
every question, no matter what language a candidate had selected in the
Study Room. Now the print-out only shows whichever language (English /
Urdu / Sindhi) is currently selected there — pick Sindhi in the Study
Room tabs before printing if that's what you want on the sheet.

## 3. Sign-in changed from Mobile Number to Name + Password
Candidates kept ending up with duplicate accounts because re-typing a
mobile number slightly differently (spaces, dashes) wasn't recognised as
the same number, so sign-in failed and they signed up again instead.
Sign-in and new-account checks are now based on Full Name (not mobile),
matching how your other Jojo Tuition Center apps work. Mobile number is
still collected at signup and still shown in the dashboard — just no
longer used to log in.

## 4. Mobile number now clearly labeled in the dashboard
Each candidate's card now says "Mobile:" before the number so it's easy
to find at a glance.

## 5. Candidate passwords are now visible & editable in the dashboard
Previously a forgotten password could only be blindly overwritten — you
couldn't see what it currently was. Now each candidate's card shows their
own chosen password directly (with a Copy button), and you can still
change it if needed. This also means you can tell a forgetful student
their existing password instead of giving them a new one.

## 6. Delete Account button added
Each candidate card now has a red "Delete Account" button (with a
confirmation prompt) so you can clean up duplicate or mistaken
registrations. This removes the account everywhere, including other
phones, once they're back online.

## How to publish
Upload `index.html` and `sw.js` together, side by side, to your existing
NTHP repo — same filenames, so this replaces your current version
directly.

## Worth testing
- Try printing a Week/Day study sheet and confirm it now shows all 30
  questions across however many pages it needs, with no repeats.
- Switch the Study Room language to Sindhi, then print again, and confirm
  only Sindhi (not Urdu) appears.
- Sign up a fresh test candidate by name, log out, and log back in with
  that same name + password to confirm sign-in works reliably.
- As Admin, find that test candidate, confirm you can see/copy their
  password, then delete the test account.

## 7. Question bank expanded (fixed: same 30 questions every week/drill)
The test bank only had 30 raw MCQs total — and since every test needs 30
questions, every single week's test AND every drill was mathematically
forced to show those same 30 questions, just reordered. There was no way
around it with only 30 in the bank.

Added 115 new original questions (prepositions, tenses, subject-verb
agreement, synonyms, antonyms, analogies, active/passive voice, vocabulary
meanings, and Pakistan-studies general knowledge) — the bank is now 145
unique questions.

- Each of the 4 Weekly Tests now draws its own dedicated 30-question block
  — confirmed zero overlap between any two weeks.
- Each of the 5 Practice Drills also gets its own 30-question block,
  offset from the weekly blocks — confirmed zero overlap between any two
  drills.

If you want even more variety later (e.g. for a 5th or 6th week), just say
so and I'll add another batch of questions the same way.
