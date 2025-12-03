import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import EndScreen from './components/EndScreen';
import useShare from './hooks/useShare';
import questionsData from './data/questions.json';
import slangData from './data/slang.json';

// Screen states
const SCREENS = {
  WELCOME: 'welcome',
  QUIZ: 'quiz',
  END: 'end'
};

// LocalStorage keys
const STORAGE_KEYS = {
  COMPLETED: 'quiz_completedQuestions',
  BRAIN_POWER: 'quiz_totalBrainPower',
  SESSIONS: 'quiz_sessions'
};

function App() {
  // Screen state
  const [currentScreen, setCurrentScreen] = useState(SCREENS.WELCOME);

  // Quiz state
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [slangResponse, setSlangResponse] = useState('');

  // Progress state
  const [brainPower, setBrainPower] = useState(0);
  const [totalBrainPower, setTotalBrainPower] = useState(0);
  const [streak, setStreak] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);

  // Completed questions (from localStorage)
  const [completedQuestions, setCompletedQuestions] = useState([]);

  // Share hook
  const { shareScore } = useShare();

  // Load from localStorage on mount
  useEffect(() => {
    const savedCompleted = localStorage.getItem(STORAGE_KEYS.COMPLETED);
    const savedBrainPower = localStorage.getItem(STORAGE_KEYS.BRAIN_POWER);

    if (savedCompleted) {
      setCompletedQuestions(JSON.parse(savedCompleted));
    }
    if (savedBrainPower) {
      setTotalBrainPower(parseInt(savedBrainPower, 10));
    }
  }, []);

  // Get a random unanswered question
  const getNextQuestion = useCallback(() => {
    const allQuestions = questionsData.questions;
    const unanswered = allQuestions.filter(q => !completedQuestions.includes(q.id));

    if (unanswered.length === 0) {
      // All questions completed, reset
      setCompletedQuestions([]);
      localStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify([]));
      return allQuestions[Math.floor(Math.random() * allQuestions.length)];
    }

    return unanswered[Math.floor(Math.random() * unanswered.length)];
  }, [completedQuestions]);

  // Get random slang response
  const getSlangResponse = (correct, currentStreak) => {
    const responses = correct ? slangData.correct : slangData.incorrect;
    let response = responses[Math.floor(Math.random() * responses.length)];

    // Add streak celebration for correct answers
    if (correct && currentStreak >= 3) {
      const streakCelebrations = [
        `${currentStreak} in a row! `,
        `That's ${currentStreak} straight! `,
        `${currentStreak}x combo! `
      ];
      response = streakCelebrations[Math.floor(Math.random() * streakCelebrations.length)] + response;
    }

    return response;
  };

  // Start quiz
  const handleStart = () => {
    setCurrentScreen(SCREENS.QUIZ);
    setBrainPower(0);
    setStreak(0);
    setSessionCorrect(0);
    setSessionTotal(0);
    setQuestionNumber(1);
    setCurrentQuestion(getNextQuestion());
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  // Handle answer selection
  const handleAnswer = (letter) => {
    if (isAnswered) return;

    setSelectedAnswer(letter);
    const correct = letter === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setIsAnswered(true);
    setSessionTotal(prev => prev + 1);

    // Update streak
    const newStreak = correct ? streak + 1 : 0;
    setStreak(newStreak);

    // Update brain power (only for correct)
    if (correct) {
      const points = 10;
      setBrainPower(prev => prev + points);
      setSessionCorrect(prev => prev + 1);
    }

    // Get slang response
    setSlangResponse(getSlangResponse(correct, correct ? newStreak : 0));

    // Mark question as completed
    const newCompleted = [...completedQuestions, currentQuestion.id];
    setCompletedQuestions(newCompleted);
    localStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(newCompleted));
  };

  // Go to next question
  const handleNext = () => {
    setQuestionNumber(prev => prev + 1);
    setCurrentQuestion(getNextQuestion());
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsCorrect(false);
  };

  // End session - go to end screen
  const handleEnd = () => {
    // Save brain power
    const newTotalPower = totalBrainPower + brainPower;
    setTotalBrainPower(newTotalPower);
    localStorage.setItem(STORAGE_KEYS.BRAIN_POWER, newTotalPower.toString());

    // Save session
    const sessions = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSIONS) || '[]');
    sessions.push({
      date: new Date().toISOString(),
      correct: sessionCorrect,
      total: sessionTotal
    });
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));

    // Go to end screen
    setCurrentScreen(SCREENS.END);
  };

  // Handle share
  const handleShare = async () => {
    const result = await shareScore(sessionCorrect, sessionTotal, totalBrainPower);
    if (result.method === 'clipboard') {
      // Could show a toast here, but keeping it simple
      alert('Score copied to clipboard! Paste it anywhere to share.');
    }
  };

  // Play again from end screen
  const handlePlayAgain = () => {
    handleStart();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-dark to-bg-light">
      <AnimatePresence mode="wait">
        {currentScreen === SCREENS.WELCOME && (
          <WelcomeScreen
            key="welcome"
            onStart={handleStart}
            totalBrainPower={totalBrainPower}
          />
        )}

        {currentScreen === SCREENS.QUIZ && currentQuestion && (
          <QuizScreen
            key="quiz"
            question={currentQuestion}
            questionNumber={questionNumber}
            brainPower={brainPower}
            streak={streak}
            onAnswer={handleAnswer}
            onNext={handleNext}
            onEnd={handleEnd}
            slangResponse={slangResponse}
            isAnswered={isAnswered}
            isCorrect={isCorrect}
            selectedAnswer={selectedAnswer}
          />
        )}

        {currentScreen === SCREENS.END && (
          <EndScreen
            key="end"
            sessionCorrect={sessionCorrect}
            sessionTotal={sessionTotal}
            brainPowerEarned={brainPower}
            totalBrainPower={totalBrainPower}
            onShare={handleShare}
            onPlayAgain={handlePlayAgain}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
