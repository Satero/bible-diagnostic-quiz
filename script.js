(function () {
  "use strict";

  const LENGTHS = [10, 20, 30, 50, 100];

  // Each quiz type has its own question bank, its own localStorage key
  // (so retaking one quiz doesn't clobber another's last result), and
  // its own label for the post-quiz breakdown ("Category" for the
  // whole-Bible bank's 8 topical categories, "Section" for a single
  // book's narrative-arc sections in the other banks).
  const QUIZ_TYPES = {
    whole: {
      label: "Whole Bible",
      subtitle: "Overall Bible knowledge — themes, books, and famous verses across the full 66-book canon.",
      questions: QUESTIONS,
      storageKey: "bibleQuizLastResult_whole",
      breakdownLabel: "By Category",
    },
    samuel1: {
      label: "1 Samuel",
      subtitle: "The narrative arc of 1 Samuel, from Samuel's birth to Saul's death.",
      questions: QUESTIONS_1SAMUEL,
      storageKey: "bibleQuizLastResult_1samuel",
      breakdownLabel: "By Section",
    },
    samuel2: {
      label: "2 Samuel",
      subtitle: "The narrative arc of 2 Samuel, from David's rise to the throne through his later reign.",
      questions: QUESTIONS_2SAMUEL,
      storageKey: "bibleQuizLastResult_2samuel",
      breakdownLabel: "By Section",
    },
    matthew: {
      label: "Matthew",
      subtitle: "Content recall across the Gospel of Matthew — people, events, and teachings in story order.",
      questions: QUESTIONS_MATTHEW,
      storageKey: "bibleQuizLastResult_matthew",
      breakdownLabel: "By Section",
    },
    matthew2: {
      label: "Matthew Quiz 2",
      subtitle: "Chapter-location recall for Matthew — in which chapter is it found?",
      questions: QUESTIONS_MATTHEW2,
      storageKey: "bibleQuizLastResult_matthew2",
      breakdownLabel: "By Section",
    },
    galatians: {
      label: "Galatians",
      subtitle: "Comprehension of Paul's argument — why he wrote Galatians and what it teaches about faith, the law, and the Spirit.",
      questions: QUESTIONS_GALATIANS,
      storageKey: "bibleQuizLastResult_galatians",
      breakdownLabel: "By Section",
      lengths: [10, 20, 38],
    },
    ezra: {
      label: "Ezra",
      subtitle: "The return from exile, rebuilding the temple, and Ezra's reforms — story recall plus the why behind it.",
      questions: QUESTIONS_EZRA,
      storageKey: "bibleQuizLastResult_ezra",
      breakdownLabel: "By Section",
      lengths: [10, 20, 38],
    },
    colossians: {
      label: "Colossians",
      subtitle: "Comprehension of Paul's letter: the supremacy of Christ, fullness in him, and the new life that follows.",
      questions: QUESTIONS_COLOSSIANS,
      storageKey: "bibleQuizLastResult_colossians",
      breakdownLabel: "By Section",
      lengths: [10, 20, 25],
    },
    philemon: {
      label: "Philemon",
      subtitle: "Paul's appeal for Onesimus: what he asks and why, plus the names in the letter.",
      questions: QUESTIONS_PHILEMON,
      storageKey: "bibleQuizLastResult_philemon",
      breakdownLabel: "By Section",
      lengths: [10, 14],
    },
  };
  const QUIZ_TYPE_ORDER = ["whole", "samuel1", "samuel2", "matthew", "matthew2", "galatians", "ezra", "colossians", "philemon"];

  // A quiz type may pin its own length options (`lengths`) — e.g. to offer
  // its full non-standard bank size. Otherwise: the standard lengths that
  // the bank is big enough to deliver.
  function lengthsFor(quizType) {
    const qt = QUIZ_TYPES[quizType];
    if (qt.lengths) return qt.lengths;
    return LENGTHS.filter((len) => len <= qt.questions.length);
  }

  const app = document.getElementById("app");

  const state = {
    screen: "start",
    quizType: "whole",
    selectedLength: 20,
    quizQuestions: [],
    currentIndex: 0,
    userInputs: [],   // what the user typed for each question
    grades: [],       // "correct" | "incorrect" | null, per question
    revealed: false,  // whether the current question's answer is shown yet
  };

  function shuffle(array) {
    const a = array.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function groupByCategory(questions) {
    const groups = {};
    questions.forEach((q) => {
      if (!groups[q.category]) groups[q.category] = [];
      groups[q.category].push(q);
    });
    return groups;
  }

  // Stratified proportional sampling using the largest-remainder method,
  // so short quizzes still sample across every category rather than
  // clustering in whichever ones luck picks. `questions` is whichever
  // quiz type's bank is currently selected.
  function sampleQuestions(questions, n) {
    const total = questions.length;
    const groups = groupByCategory(questions);
    const categories = Object.keys(groups);

    const allocations = categories.map((cat) => {
      const exact = (n * groups[cat].length) / total;
      return { cat, floor: Math.floor(exact), remainder: exact - Math.floor(exact) };
    });

    let allocated = allocations.reduce((sum, a) => sum + a.floor, 0);
    let remaining = n - allocated;

    allocations.sort((a, b) => b.remainder - a.remainder);
    for (let i = 0; i < allocations.length && remaining > 0; i++) {
      allocations[i].floor += 1;
      remaining--;
    }

    const countByCategory = {};
    allocations.forEach((a) => {
      countByCategory[a.cat] = Math.min(a.floor, groups[a.cat].length);
    });

    let selected = [];
    categories.forEach((cat) => {
      const picked = shuffle(groups[cat]).slice(0, countByCategory[cat]);
      selected = selected.concat(picked);
    });

    return shuffle(selected);
  }

  function startQuiz(n) {
    state.quizQuestions = sampleQuestions(QUIZ_TYPES[state.quizType].questions, n);
    state.currentIndex = 0;
    state.userInputs = new Array(state.quizQuestions.length).fill("");
    state.grades = new Array(state.quizQuestions.length).fill(null);
    state.revealed = false;
    state.screen = "quiz";
    render();
  }

  function checkAnswer() {
    const input = document.getElementById("answer-input");
    state.userInputs[state.currentIndex] = input ? input.value : "";
    state.revealed = true;
    render();
  }

  function gradeAnswer(grade) {
    state.grades[state.currentIndex] = grade;
    if (state.currentIndex < state.quizQuestions.length - 1) {
      state.currentIndex++;
      state.revealed = false;
      render();
    } else {
      finishQuiz();
    }
  }

  function computeResult() {
    const byCategory = {};
    let correct = 0;

    state.quizQuestions.forEach((q, i) => {
      const isCorrect = state.grades[i] === "correct";
      if (isCorrect) correct++;
      if (!byCategory[q.category]) byCategory[q.category] = { correct: 0, total: 0 };
      byCategory[q.category].total++;
      if (isCorrect) byCategory[q.category].correct++;
    });

    return {
      date: new Date().toISOString(),
      total: state.quizQuestions.length,
      correct,
      byCategory,
    };
  }

  function finishQuiz() {
    const result = computeResult();
    try {
      localStorage.setItem(QUIZ_TYPES[state.quizType].storageKey, JSON.stringify(result));
    } catch (e) {
      // localStorage unavailable (private browsing, etc.) — safe to ignore
    }
    state.screen = "results";
    render();
  }

  function retake() {
    state.screen = "start";
    render();
  }

  function loadLastResult(quizType) {
    try {
      const raw = localStorage.getItem(QUIZ_TYPES[quizType].storageKey);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  }

  function renderStart() {
    const last = loadLastResult(state.quizType);
    const quizTypeOptions = QUIZ_TYPE_ORDER.map((key) => {
      const qt = QUIZ_TYPES[key];
      return `<div class="quiz-type-option${key === state.quizType ? " selected" : ""}" data-quiz-type="${key}">
        <span class="quiz-type-label">${qt.label}</span>
        <span class="quiz-type-subtitle">${qt.subtitle}</span>
      </div>`;
    }).join("");
    // Length options never exceed the active quiz's bank size, so a
    // shorter bank (e.g. Matthew Quiz 2's 50 questions) never offers a
    // length it can't actually deliver.
    const lengthOptions = lengthsFor(state.quizType).map(
      (len) =>
        `<div class="length-option${len === state.selectedLength ? " selected" : ""}" data-length="${len}">${len}</div>`
    ).join("");

    app.innerHTML = `
      <h1>Bible Diagnostic Quiz</h1>
      <p>Free-response questions &mdash; not multiple choice. Type your answer, reveal the accepted answer, and grade yourself. Test overall Bible themes and famous verses, or focus on a single book's story.</p>
      <div class="card">
        <h2>Which quiz?</h2>
        <div class="quiz-type-grid">${quizTypeOptions}</div>
      </div>
      <div class="card">
        <h2>How many questions?</h2>
        <div class="length-grid">${lengthOptions}</div>
        <button class="btn" id="start-btn">Start Quiz</button>
      </div>
      ${
        last
          ? `<p class="last-result">Last attempt (${QUIZ_TYPES[state.quizType].label}): ${last.correct}/${last.total} on ${formatDate(last.date)}</p>`
          : ""
      }
    `;

    app.querySelectorAll(".quiz-type-option").forEach((el) => {
      el.addEventListener("click", () => {
        state.quizType = el.dataset.quizType;
        // If the previously-selected length isn't offered for this quiz,
        // fall back to the largest offered length at or below it (or the
        // smallest offered one if none are).
        const available = lengthsFor(state.quizType);
        if (!available.includes(state.selectedLength)) {
          const atOrBelow = available.filter((len) => len <= state.selectedLength);
          state.selectedLength = atOrBelow.length ? atOrBelow[atOrBelow.length - 1] : available[0];
        }
        render();
      });
    });

    app.querySelectorAll(".length-option").forEach((el) => {
      el.addEventListener("click", () => {
        state.selectedLength = Number(el.dataset.length);
        render();
      });
    });

    document.getElementById("start-btn").addEventListener("click", () => {
      startQuiz(state.selectedLength);
    });
  }

  function renderQuiz() {
    const total = state.quizQuestions.length;
    const q = state.quizQuestions[state.currentIndex];
    const progressPct = Math.round(((state.currentIndex + 1) / total) * 100);
    const typedValue = state.userInputs[state.currentIndex] || "";

    const acceptedHtml =
      q.accepted && q.accepted.length
        ? `<p class="accepted-note">Also accepted: ${q.accepted.join("; ")}</p>`
        : "";

    // Present only where a chapter reference already exists on the
    // question (esvChapter) — never invented, so it lets the user
    // cross-reference the passage without implying a citation we
    // didn't already stand behind.
    const esvLinkHtml = q.esvChapter
      ? `<a class="esv-link" href="https://www.esv.org/${q.esvChapter.replace(/ /g, "+")}/" target="_blank" rel="noopener noreferrer">Read ${q.esvChapter} on ESV.org ↗</a>`
      : "";

    const revealHtml = state.revealed
      ? `
        <div class="reveal-box">
          <div class="reveal-label">Accepted answer</div>
          <div class="reveal-answer">${q.answer}</div>
          ${acceptedHtml}
          ${esvLinkHtml}
        </div>
        <p class="grade-prompt">Did you get it right?</p>
        <div class="grade-actions">
          <button class="btn btn-correct" id="grade-correct-btn">I got it right</button>
          <button class="btn btn-incorrect" id="grade-incorrect-btn">I got it wrong</button>
        </div>
      `
      : `
        <div class="quiz-actions">
          <button class="btn" id="check-btn">Check Answer</button>
        </div>
      `;

    app.innerHTML = `
      <div class="progress-bar"><div class="progress-fill" style="width:${progressPct}%"></div></div>
      <div class="question-progress">Question ${state.currentIndex + 1} of ${total}</div>
      <p class="question-text">${q.prompt}</p>
      <input type="text" id="answer-input" class="answer-input" placeholder="Type your answer&hellip;" value="${typedValue.replace(/"/g, "&quot;")}" ${state.revealed ? "disabled" : ""} autocomplete="off">
      ${revealHtml}
    `;

    if (!state.revealed) {
      const input = document.getElementById("answer-input");
      input.focus();
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") checkAnswer();
      });
      document.getElementById("check-btn").addEventListener("click", checkAnswer);
    } else {
      document.getElementById("grade-correct-btn").addEventListener("click", () => gradeAnswer("correct"));
      document.getElementById("grade-incorrect-btn").addEventListener("click", () => gradeAnswer("incorrect"));
    }
  }

  function renderResults() {
    const result = computeResult();
    const pct = Math.round((result.correct / result.total) * 100);

    const breakdownHtml = Object.keys(result.byCategory)
      .map((cat) => {
        const c = result.byCategory[cat];
        const catPct = Math.round((c.correct / c.total) * 100);
        return `
          <div class="breakdown-row">
            <div class="breakdown-header"><span>${cat}</span><span>${c.correct}/${c.total}</span></div>
            <div class="breakdown-bar"><div class="breakdown-fill" style="width:${catPct}%"></div></div>
          </div>
        `;
      })
      .join("");

    const categoryOrder = [];
    state.quizQuestions.forEach((q) => {
      if (!categoryOrder.includes(q.category)) categoryOrder.push(q.category);
    });

    function reviewItemHtml(q, i) {
      const isCorrect = state.grades[i] === "correct";
      const userText = state.userInputs[i] && state.userInputs[i].trim() ? state.userInputs[i] : "(left blank)";
      return `
        <div class="review-item">
          <div class="review-question">${q.prompt}</div>
          <div class="review-answer ${isCorrect ? "correct" : "incorrect"}">Your answer: ${userText}</div>
          <div class="review-answer correct">Accepted answer: ${q.answer}</div>
        </div>
      `;
    }

    function reviewGroupHtml(matchesBucket) {
      return categoryOrder
        .map((cat) => {
          const items = state.quizQuestions
            .map((q, i) => ({ q, i }))
            .filter(({ q, i }) => q.category === cat && matchesBucket(i));
          if (!items.length) return "";
          return `
            <details class="review-subgroup">
              <summary>${cat} (${items.length})</summary>
              ${items.map(({ q, i }) => reviewItemHtml(q, i)).join("")}
            </details>
          `;
        })
        .join("");
    }

    const correctHtml = reviewGroupHtml((i) => state.grades[i] === "correct");
    const incorrectHtml = reviewGroupHtml((i) => state.grades[i] !== "correct");

    app.innerHTML = `
      <h1>Results</h1>
      <div class="card score-summary">
        <div class="score-number">${result.correct}/${result.total}</div>
        <div class="score-label">${pct}% correct (self-graded)</div>
      </div>
      <div class="card">
        <h2>${QUIZ_TYPES[state.quizType].breakdownLabel}</h2>
        ${breakdownHtml}
      </div>
      <div class="result-actions">
        <button class="btn" id="retake-btn">Take Another Quiz</button>
      </div>
      <div class="card">
        <h2>Review</h2>
        <details class="review-group">
          <summary>Correct Answers (${result.correct})</summary>
          ${correctHtml}
        </details>
        <details class="review-group">
          <summary>Incorrect Answers (${result.total - result.correct})</summary>
          ${incorrectHtml}
        </details>
      </div>
    `;

    document.getElementById("retake-btn").addEventListener("click", retake);
  }

  function render() {
    if (state.screen === "start") renderStart();
    else if (state.screen === "quiz") renderQuiz();
    else if (state.screen === "results") renderResults();
  }

  render();
})();
