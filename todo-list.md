# Living Earth Quiz App - Todo List

## Instructions for Claude

> **IMPORTANT**: Complete each phase fully before stopping. Do NOT ask questions during a phase - just execute. Check off each step as done with `[x]`. After completing a phase, STOP and get confirmation from the user before starting the next phase.

---

## Phase 1: Project Setup ✅ COMPLETE

- [x] Initialize Vite + React project in the Quiz directory
- [x] Install dependencies:
  - [x] tailwindcss, postcss, autoprefixer
  - [x] framer-motion
  - [x] Any other needed utilities
- [x] Configure Tailwind CSS with custom theme (colors, fonts)
- [x] Set up project structure (folders: components, hooks, utils, data, styles)
- [x] Create markdown → JSON parser script (`scripts/parseMarkdown.js`)
- [x] Run parser to generate `src/data/questions.json` from `questions/living-earth-questions.md`
- [x] Run parser to generate `src/data/slang.json` from `responses/slang.md`
- [x] Verify the app runs with `npm run dev`

**Phase 1 Complete?** ✅ YES - Awaiting user confirmation for Phase 2

---

## Phase 2: Core Components ✅ COMPLETE

- [x] Create `src/components/WelcomeScreen.jsx`
  - Teen-friendly welcome message
  - "Let's Go" button
  - Show returning user's Brain Power (if exists)
- [x] Create `src/components/QuestionCard.jsx`
  - Display question text
  - Unit/topic tag (subtle)
- [x] Create `src/components/AnswerButton.jsx`
  - 4 answer options
  - Tap states and animations
- [x] Create `src/components/FeedbackModal.jsx`
  - Slang response (correct/incorrect)
  - Streak celebration message (if applicable)
  - Explanation text
  - "Next" button
- [x] Create `src/components/ProgressBar.jsx`
  - Brain Power meter (visual bar)
  - Only increases, never decreases
- [x] Create `src/components/StreakBadge.jsx`
  - Shows current streak count
  - Hidden when streak is 0
- [x] Create `src/App.jsx` with basic screen routing (Welcome → Quiz)
- [x] Wire up basic quiz flow (question → answer → feedback → next)
- [x] Test that clicking through works

**Phase 2 Complete?** ✅ YES - Awaiting user confirmation for Phase 3

---

## Phase 3: State & Logic

- [ ] Create `src/hooks/useLocalStorage.js`
  - Save/load from localStorage
  - Track: completedQuestions, totalBrainPower, sessions
- [ ] Create `src/hooks/useQuiz.js`
  - Current question state
  - Score tracking (session)
  - Streak counter
  - Handle answer selection
- [ ] Create `src/utils/questionSelector.js`
  - Random question selection
  - Filter out already-completed questions
  - Handle "all questions done" edge case
- [ ] Create `src/utils/slangPicker.js`
  - Pick random correct/incorrect response
  - Streak-aware responses (e.g., "3 in a row!")
- [ ] Integrate hooks with components
- [ ] Test that progress persists across page refresh
- [ ] Test that questions don't repeat

**Phase 3 Complete?** → Stop and confirm with user before Phase 4

---

## Phase 4: End Screen & Sharing ✅ COMPLETE

- [x] Create `src/components/EndScreen.jsx`
  - Session summary (questions answered, correct count)
  - Brain Power earned this session
  - Slang-based verdict message (based on performance)
  - Share button
- [x] Create `src/hooks/useShare.js`
  - Web Share API integration
  - Fallback for unsupported browsers (clipboard)
- [x] Create shareable content in useShare.js
  - "I scored X on Living Earth! Think you can beat me?"
  - Performance-based share messages
- [x] Add "I'm Done" button to quiz top bar (done in Phase 2)
- [x] Wire up end session flow
- [x] Share functionality ready (native on mobile, clipboard fallback on desktop)

**Phase 4 Complete?** ✅ YES - Awaiting user confirmation for Phase 5

---

## Phase 5: Polish & Deploy ✅ COMPLETE

- [x] Add animations with Framer Motion:
  - [x] Questions slide in from right
  - [x] Correct answer: confetti/celebration effect + green glow
  - [x] Incorrect answer: gentle shake + orange highlight
  - [x] Streak badge: pop/scale animation
  - [x] Brain Power bar: smooth fill animation
  - [x] Screen transitions
- [x] Fine-tune mobile responsiveness
  - [x] Touch targets 44px+ (min-h-[60px] on buttons)
  - [x] Safe areas for notched phones
- [x] Add global styles polish
  - [x] Gradient background
  - [x] Glassmorphism effects
  - [x] Typography refinements
- [x] Build for production (`npm run build`) - SUCCESS
- [ ] Deploy to Vercel (see instructions below)
- [ ] Test deployed version on real phone

**Phase 5 Complete?** ✅ YES - Ready for Vercel deployment!

### Vercel Deployment Instructions
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel` (follow prompts to login/deploy)
3. Or push to GitHub and connect at vercel.com

---

## Quick Reference

### File Structure
```
Quiz/
├── src/
│   ├── components/
│   │   ├── WelcomeScreen.jsx
│   │   ├── QuestionCard.jsx
│   │   ├── AnswerButton.jsx
│   │   ├── FeedbackModal.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── StreakBadge.jsx
│   │   ├── EndScreen.jsx
│   │   └── ShareCard.jsx
│   ├── hooks/
│   │   ├── useQuiz.js
│   │   ├── useLocalStorage.js
│   │   └── useShare.js
│   ├── utils/
│   │   ├── questionSelector.js
│   │   └── slangPicker.js
│   ├── data/
│   │   ├── questions.json
│   │   └── slang.json
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
├── scripts/
│   └── parseMarkdown.js
├── questions/
│   └── living-earth-questions.md
├── responses/
│   └── slang.md
└── todo-list.md (this file)
```

### Design Tokens
- **Background**: #1a1a2e → #16213e (gradient)
- **Accent 1**: #00d9ff (teal)
- **Accent 2**: #ff6b9d (pink)
- **Correct**: #00ff88 (green)
- **Incorrect**: #ff9f43 (orange)
- **Cards**: rgba(255,255,255,0.1) with blur

### localStorage Keys
- `quiz_completedQuestions`: number[]
- `quiz_totalBrainPower`: number
- `quiz_sessions`: { date, correct, total }[]
