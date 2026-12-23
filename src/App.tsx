import React, { useEffect, useRef, useState } from 'react';
import { buildShuffledMatchQuestions, GameMode, SlangQuestion } from './data/slangData';
import {
  initAudioLifecycle,
  playClick,
  playCorrect,
  playPop,
  playTickNormal,
  playTickUrgent,
  playTimeout,
  playTurnReady,
  playWinner,
  playWrong,
  syncBgm,
} from './utils/sound';
import {
  getProfileForMode,
  loadPersistedState,
  markWordLearned,
  recordMatchResult,
  saveProfileForMode,
  saveSoundPreference,
  saveTimerPreference,
  TimerOption,
} from './utils/storage';
import {
  AnswerOutcome,
  HomeScreen,
  PassPhoneScreen,
  QuestionScreen,
  ResultScreen,
  SetupNamesScreen,
  WinnerScreen,
} from './components/Screens';

type GamePhase = 'home' | 'setup' | 'pass' | 'question' | 'result' | 'winner';

export default function App() {
  // Playable game state
  const [persisted, setPersisted] = useState(() => loadPersistedState());
  const [gameMode, setGameMode] = useState<GameMode>('genz-vs-milenial');
  const [soundEnabled, setSoundEnabled] = useState(() => loadPersistedState().soundEnabled);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;
  const [timerSeconds, setTimerSeconds] = useState<TimerOption>(() => loadPersistedState().timerSeconds);
  const [phase, setPhase] = useState<GamePhase>('home');
  const [p1Name, setP1Name] = useState(() => getProfileForMode(loadPersistedState(), 'genz-vs-milenial').p1Name);
  const [p2Name, setP2Name] = useState(() => getProfileForMode(loadPersistedState(), 'genz-vs-milenial').p2Name);
  const [p1Avatar, setP1Avatar] = useState(() => getProfileForMode(loadPersistedState(), 'genz-vs-milenial').p1Avatar);
  const [p2Avatar, setP2Avatar] = useState(() => getProfileForMode(loadPersistedState(), 'genz-vs-milenial').p2Avatar);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(() => loadPersistedState().timerSeconds);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [outcome, setOutcome] = useState<AnswerOutcome>('correct');
  const [showExitDialog, setShowExitDialog] = useState(false);
  const [activeQuestions, setActiveQuestions] = useState<SlangQuestion[]>(() =>
    buildShuffledMatchQuestions('genz-vs-milenial'),
  );

  const currentQuestion = activeQuestions[questionIndex];

  // Unlock Web Audio on first user gesture and sync retro BGM with soundEnabled
  useEffect(() => {
    const cleanup = initAudioLifecycle(() => soundEnabledRef.current);
    return cleanup;
  }, []);

  useEffect(() => {
    syncBgm(soundEnabled);
  }, [soundEnabled]);

  // Countdown timer during Question phase (disabled when timerSeconds === 0; pauses when exit dialog is open or option selected)
  useEffect(() => {
    if (
      phase !== 'question' ||
      timerSeconds === 0 ||
      showExitDialog ||
      selectedOption !== null
    ) {
      return;
    }

    if (secondsLeft <= 0) {
      playTimeout(soundEnabled);
      setPersisted(markWordLearned(currentQuestion.id));
      setOutcome('timeout');
      setPhase('result');
      return;
    }

    if (secondsLeft <= 3) {
      playTickUrgent(soundEnabled);
    } else {
      playTickNormal(soundEnabled);
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [phase, timerSeconds, secondsLeft, showExitDialog, selectedOption, soundEnabled]);

  const resetToHome = () => {
    playClick(soundEnabled);
    setPhase('home');
    setQuestionIndex(0);
    setP1Score(0);
    setP2Score(0);
    setSecondsLeft(timerSeconds);
    setSelectedOption(null);
    setShowExitDialog(false);
  };

  const startFreshMatch = () => {
    playClick(soundEnabled);
    setPersisted(
      saveProfileForMode(gameMode, {
        p1Name: p1Name.trim() || p1Name,
        p2Name: p2Name.trim() || p2Name,
        p1Avatar,
        p2Avatar,
      }),
    );
    setActiveQuestions(buildShuffledMatchQuestions(gameMode));
    setQuestionIndex(0);
    setP1Score(0);
    setP2Score(0);
    setSecondsLeft(timerSeconds);
    setSelectedOption(null);
    setShowExitDialog(false);
    setPhase('pass');
  };

  const handleSelectMode = (mode: GameMode) => {
    playClick(soundEnabled);
    setGameMode(mode);
    setActiveQuestions(buildShuffledMatchQuestions(mode));
    const profile = getProfileForMode(persisted, mode);
    setP1Name(profile.p1Name);
    setP2Name(profile.p2Name);
    setP1Avatar(profile.p1Avatar);
    setP2Avatar(profile.p2Avatar);
    setPhase('setup');
  };

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null) return;
    playClick(soundEnabled);
    setSelectedOption(optionIdx);

    const isCorrect = optionIdx === currentQuestion.correctIndex;
    window.setTimeout(() => {
      if (isCorrect) {
        if (currentQuestion.targetPlayer === 'p1') {
          setP1Score((s) => s + 100);
        } else {
          setP2Score((s) => s + 100);
        }
        playCorrect(soundEnabled);
        setOutcome('correct');
      } else {
        playWrong(soundEnabled);
        setOutcome('wrong');
      }
      setPersisted(markWordLearned(currentQuestion.id));
      setPhase('result');
    }, 240);
  };

  const handleNextAfterResult = () => {
    if (questionIndex + 1 >= activeQuestions.length) {
      playWinner(soundEnabled, p1Score === p2Score);
      setPersisted(recordMatchResult(p1Score, p2Score));
      setPhase('winner');
      return;
    }
    playClick(soundEnabled);
    setQuestionIndex((prev) => prev + 1);
    setSecondsLeft(timerSeconds);
    setSelectedOption(null);
    setPhase('pass');
  };

  return (
    <main className="min-h-dvh w-full bg-[#FFF6E5] text-[#1F1B2E]">
      {phase === 'home' && (
        <HomeScreen
          onSelectMode={handleSelectMode}
          soundEnabled={soundEnabled}
          learnedWordIds={persisted.learnedWordIds}
          onToggleSound={() => {
            const next = !soundEnabled;
            setSoundEnabled(next);
            setPersisted(saveSoundPreference(next));
            if (next) playClick(true);
          }}
        />
      )}

      {phase === 'setup' && (
        <SetupNamesScreen
          mode={gameMode}
          p1Name={p1Name}
          p2Name={p2Name}
          p1Avatar={p1Avatar}
          p2Avatar={p2Avatar}
          timerSeconds={timerSeconds}
          onChangeP1Name={setP1Name}
          onChangeP2Name={setP2Name}
          onSelectP1Avatar={(id) => {
            playPop(soundEnabled);
            setP1Avatar(id);
          }}
          onSelectP2Avatar={(id) => {
            playPop(soundEnabled);
            setP2Avatar(id);
          }}
          onSelectTimer={(sec) => {
            playPop(soundEnabled);
            setTimerSeconds(sec);
            setSecondsLeft(sec);
            setPersisted(saveTimerPreference(sec));
          }}
          onBack={resetToHome}
          onNext={startFreshMatch}
        />
      )}

      {phase === 'pass' && (
        <PassPhoneScreen
          mode={gameMode}
          player={currentQuestion.targetPlayer}
          playerName={currentQuestion.targetPlayer === 'p1' ? p1Name : p2Name}
          avatarId={currentQuestion.targetPlayer === 'p1' ? p1Avatar : p2Avatar}
          questionNumber={questionIndex + 1}
          onReady={() => {
            playTurnReady(soundEnabled);
            setSecondsLeft(timerSeconds);
            setSelectedOption(null);
            setPhase('question');
          }}
          onRequestExit={() => {
            playClick(soundEnabled);
            setShowExitDialog(true);
          }}
          showExitDialog={showExitDialog}
          onCancelExit={() => {
            playClick(soundEnabled);
            setShowExitDialog(false);
          }}
          onConfirmExit={resetToHome}
        />
      )}

      {phase === 'question' && (
        <QuestionScreen
          mode={gameMode}
          question={currentQuestion}
          questionIndex={questionIndex}
          totalQuestions={activeQuestions.length}
          p1Name={p1Name}
          p2Name={p2Name}
          p1Avatar={p1Avatar}
          p2Avatar={p2Avatar}
          p1Score={p1Score}
          p2Score={p2Score}
          secondsLeft={secondsLeft}
          timerSeconds={timerSeconds}
          selectedOption={selectedOption}
          onSelectOption={handleSelectOption}
          onRequestExit={() => {
            playClick(soundEnabled);
            setShowExitDialog(true);
          }}
          showExitDialog={showExitDialog}
          onCancelExit={() => {
            playClick(soundEnabled);
            setShowExitDialog(false);
          }}
          onConfirmExit={resetToHome}
        />
      )}

      {phase === 'result' && (
        <ResultScreen
          mode={gameMode}
          question={currentQuestion}
          outcome={outcome}
          p1Name={p1Name}
          p2Name={p2Name}
          p1Avatar={p1Avatar}
          p2Avatar={p2Avatar}
          p1Score={p1Score}
          p2Score={p2Score}
          isLastQuestion={questionIndex + 1 >= activeQuestions.length}
          onNext={handleNextAfterResult}
          onRequestExit={() => {
            playClick(soundEnabled);
            setShowExitDialog(true);
          }}
          showExitDialog={showExitDialog}
          onCancelExit={() => {
            playClick(soundEnabled);
            setShowExitDialog(false);
          }}
          onConfirmExit={resetToHome}
        />
      )}

      {phase === 'winner' && (
        <WinnerScreen
          mode={gameMode}
          p1Name={p1Name}
          p2Name={p2Name}
          p1Avatar={p1Avatar}
          p2Avatar={p2Avatar}
          p1Score={p1Score}
          p2Score={p2Score}
          highScore={persisted.highScore}
          onPlayAgain={startFreshMatch}
          onHome={resetToHome}
        />
      )}
    </main>
  );
}
