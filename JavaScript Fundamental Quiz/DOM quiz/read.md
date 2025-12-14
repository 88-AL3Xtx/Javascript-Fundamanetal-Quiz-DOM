# JavaScript Quiz Test

A small client-side multiple-choice quiz built with HTML, CSS and JavaScript. Open the `index.html` file in a browser to run — no build tools or server required.

---

## Demo

- Open `index.html` in any modern browser.
- Click an answer to reveal correct/incorrect highlights.
- Click "Next Question" to go to the next question.
- At the end you'll see your score and can "Play Again".

---

## Files

- `index.html` — markup for the quiz UI.
- `index.css` — styles for layout, buttons and visual feedback.
- `quiz.js` — quiz data and main logic (questions array, UI rendering, event handlers).
- `final.js` — referenced in the HTML (if you have additional scripts place them here). If you don't use it you can remove the reference from `index.html`.

---

## Setup

1. Place the four files in the same folder (or at least `index.html`, `index.css`, and `quiz.js`).
2. Open `index.html` in your browser.

No dependencies or build steps required.

---

## How it works (high level)

- `questions` is an array of objects. Each object has `question` (string) and `answers` (array of { text, correct }).
- When the quiz starts `startQuiz()` sets counters and calls `showQuestions()`.
- `showQuestions()` clears previous answers, displays the current question, creates answer buttons and attaches `selectAnswer` handlers.
- `selectAnswer()` marks the selected button as `.correct` or `.incorrect`, reveals the correct answer, disables all answer buttons and shows the Next button.
- `handleNextButton()` increments the index; if all questions answered it calls `showScore()` which displays the score and a "Play Again" button.

---

## Notes, Known Issues & Suggestions

- Styling selector mismatch: CSS uses `.question-container h2` but the HTML element has `id="question-container"`. Change the CSS selector to `#question-container h2` so question heading styles apply.
- The HTML loads `final.js` before `quiz.js`. If `final.js` is unused you can remove it. If it depends on `quiz.js` ensure correct ordering.
- Accessibility improvements:
  - Add semantic elements (use `<main>`, `<section>`).
  - Add `aria-live` to the question area to announce new questions to screen readers.
  - Allow keyboard navigation for answer buttons (they are buttons already, good).
- UX improvements:
  - Shuffle questions and/or answers to avoid memorization.
  - Prevent clicking "Next Question" until an answer is selected (currently Next appears after a choice — keep or change as desired).
  - Add score persistence (localStorage) or a results breakdown at the end.
- Minor code suggestions:
  - When setting data attributes, prefer `button.setAttribute('data-correct', answer.correct)` for clarity.
  - Use `const questionElement = document.getElementById('question-container');` (already used) but consider targeting the inner heading (`querySelector('#question-container h2')`) if you want to keep the H2 wrapper.
  - Consider renaming `startOfQuestion` to `currentQuestionIndex` for clearer meaning.

---

## Example: Quick fixes

- CSS selector fix:

  ```css
  /* change this */
  .question-container h2 { ... }

  /* to this */
  #question-container h2 { ... }
  ```

- If `final.js` is not needed, remove this line from `index.html`:

  ```html
  <script src="final.js"></script>
  ```

---

## Suggestions for features to add

- Timer per question.
- Progress bar.
- Question categories and difficulty.
- Show correct answers explanation below each question.
- Persist high scores.

---

## License

MIT — feel free to reuse and modify.

---

## Contact

If you want the README customized further (titre, more docs, screenshots, GitHub Actions for deployments), tell me how you'd like it styled or which repository structure you're using and I can update it.
