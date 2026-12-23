# Bible Diagnostic Quiz

A static web app that tests Bible knowledge &mdash; themes, book content, and famous verses &mdash; rather than obscure trivia. Questions are free-response, not multiple choice: recall a book/chapter reference, fill in a missing word, or cite where a famous verse is found. Pick a quiz, pick a length (10, 20, 30, 50, or 100 questions), and get a score plus a breakdown at the end.

No backend, no build step, no dependencies. Just HTML, CSS, and vanilla JS.

## How it works

- Nine quiz banks to choose from, each its own file:
  - `questions.js` &mdash; **Whole Bible**, 104 questions across 8 topical categories: Pentateuch, Historical Books, Wisdom & Poetry, Prophets, Gospels, Acts & Early Church, Epistles, and Revelation & Famous Verses.
  - `questions-1samuel.js` &mdash; **1 Samuel**, 100 questions across 7 sections following the book's narrative arc, from Samuel's birth to Saul's death.
  - `questions-2samuel.js` &mdash; **2 Samuel**, 100 questions across 6 sections following the book's narrative arc, from David's rise to the throne through his later reign.
  - `questions-matthew.js` &mdash; **Matthew**, 100 questions across 8 sections following the book's narrative arc, from the genealogy and birth through the resurrection and Great Commission.
  - `questions-matthew2.js` &mdash; **Matthew Quiz 2**, 50 questions across the same 8 sections, testing a different thing: not what happened, but which chapter it's found in.
  - `questions-galatians.js` &mdash; **Galatians**, 38 comprehension questions across 5 sections following Paul's argument: what he says, why, and how it connects (including Gal 2:20 and the fruit of the Spirit as verse recall).
  - `questions-ezra.js` &mdash; **Ezra**, 38 questions across 6 sections following the book: the decree and return, the altar and foundation, opposition, completion of the temple, Ezra's journey, and the mixed-marriage crisis. A mix of story recall and "why" questions, including Ezra 7:10 word-for-word and naming the three Persian kings of Ezra 6:14.
  - `questions-colossians.js` &mdash; **Colossians**, 25 comprehension questions across 6 sections following the letter: what Paul says, why, and how it connects (including the five things to "put on" in Col 3:12 as recall).
  - `questions-philemon.js` &mdash; **Philemon**, 14 questions across 3 sections: Paul's appeal for Onesimus, name recall from the greeting and closing, and a fill-in-the-blank from Philemon 15-16.
- The homepage shows a one-line description under each quiz so you know what it tests before picking one.
- When you start a quiz, questions are sampled **proportionally across all categories/sections** in that bank (not purely at random), so even a 10-question quiz gives a meaningful breakdown rather than random luck. The length picker (10/20/30/50/100) only offers lengths the selected bank can actually deliver &mdash; a 50-question bank like Matthew Quiz 2 won't offer "100." A quiz can also pin its own options: Galatians and Ezra (38 questions each) offer 10/20/38, with 38 being the full bank, Colossians offers 10/20/25, and Philemon offers 10/14.
- **Grading is self-graded, like a flashcard.** You type your answer, click "Check Answer" to reveal the accepted answer (plus any accepted alternate phrasings), and then mark yourself right or wrong. This avoids the problem of a computer trying to auto-parse every valid way to phrase something like "1 Kings and 2 Kings" &mdash; you're the judge.
- Each quiz remembers its own last result independently in your browser's `localStorage`, so retaking one doesn't overwrite another's. This is per-device/per-browser only &mdash; there are no accounts and nothing is synced anywhere.
- Verse-citation questions quote the ESV translation (see the attribution notice in the app footer, required by Crossway's permissions policy). Where a question already has a chapter reference, the reveal screen also shows a "Read [Book Chapter] on ESV.org" link so you can cross-reference the passage yourself.

## Run it locally

No build step needed. Either:

```bash
open index.html
```

or serve it with any static file server, e.g.:

```bash
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a new GitHub repository (e.g. `bible-diagnostic-quiz`) and push this directory to it:
   ```bash
   git remote add origin https://github.com/<your-username>/bible-diagnostic-quiz.git
   git branch -M main
   git push -u origin main
   ```
2. On GitHub, go to the repo's **Settings &rarr; Pages**.
3. Under "Build and deployment", set **Source** to "Deploy from a branch".
4. Set **Branch** to `main` and folder to `/ (root)`, then save.
5. GitHub will publish the site at `https://<your-username>.github.io/bible-diagnostic-quiz/` within a minute or two.

## Extending a question bank

Each `questions*.js` file is a plain JS array &mdash; each entry looks like:

```js
{ id: 101, category: "Gospels", prompt: "...", answer: "...", accepted: ["alternate phrasing", "..."], esvChapter: "Matthew 9" }
```

`category` is a topical category in the Whole Bible bank, or a narrative-arc section (e.g. "Saul Becomes King") in the single-book banks &mdash; either way it drives both the proportional sampling and the post-quiz breakdown. `answer` is the canonical accepted answer shown when the user checks their work, and should include a chapter/verse reference where one is applicable. `accepted` is optional &mdash; a list of other phrasings worth showing as also-acceptable (only include it when there's real ambiguity worth calling out). `esvChapter` is optional &mdash; a `"Book Chapter"` string (no verse) that renders a "Read on ESV.org" link on the reveal screen; only include it when the answer already names a specific chapter, never invent one for a broad thematic answer that doesn't map to a single chapter. Add new entries to any category/section in the right bank and they'll automatically be included in that quiz's proportional sampling &mdash; no other code changes needed.

To add a whole new quiz (another book, say), create a new `questions-<name>.js` file following the same shape, add its `<script>` tag in `index.html` before `script.js`, and register it in the `QUIZ_TYPES` object near the top of `script.js` (label, a one-line subtitle, the array, a unique `localStorage` key, and a breakdown label). The length picker and ESV.org links both work automatically off the array you pass in. For a bank whose size isn't a standard length, add an optional `lengths: [...]` array to its entry to pin the options (e.g. `[10, 20, 38]`).
