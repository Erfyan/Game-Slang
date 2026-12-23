import React, { useEffect, useRef, useState } from 'react';
import {
  buildShuffledMatchQuestions,
  DifficultyLevel,
  drawTiebreakerPair,
  GameMode,
  SlangQuestion,
} from './data/slangData';
import {
  hapticCorrect,
  hapticTap,
  hapticUrgent,
  hapticWinner,
  hapticWrong,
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
  saveBgmPreference,
  saveDifficultyPreference,
  saveHapticsPreference,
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
  const [bgmEnabled, setBgmEnabled] = useState(() => loadPersistedState().bgmEnabled);
  const [hapticsEnabled, setHapticsEnabled] = useState(() => loadPersistedState().hapticsEnabled);
  const bgmEnabledRef = useRef(bgmEnabled);
  bgmEnabledRef.current = bgmEnabled;
  const [timerSeconds, setTimerSeconds] = useState<TimerOption>(() => loadPersistedState().timerSeconds);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(() => loadPersistedState().difficulty);
  const [phase, setPhase] = useState<GamePhase>('home');
  const [p1Name, setP1Name] = useState(() => getProfileForMode(loadPersistedState(), 'genz-vs-milenial').p1Name);
  const [p2Name, setP2Name] = useState(() => getProfileForMode(loadPersistedState(), 'genz-vs-milenial').p2Name);
  const [p1Avatar, setP1Avatar] = useState(() => getProfileForMode(loadPersistedState(), 'genz-vs-milenial').p1Avatar);
  const [p2Avatar, setP2Avatar] = useState(() => getProfileForMode(loadPersistedState(), 'genz-vs-milenial').p2Avatar);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [p1Streak, setP1Streak] = useState(0);
  const [p2Streak, setP2Streak] = useState(0);
  const [p1LifelineLeft, setP1LifelineLeft] = useState(1);
  const [p2LifelineLeft, setP2LifelineLeft] = useState(1);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [lastPointsEarned, setLastPointsEarned] = useState(100);
  const [lastSpeedBonus, setLastSpeedBonus] = useState(0);
  const [lastStreakBonus, setLastStreakBonus] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(() => loadPersistedState().timerSeconds);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [outcome, setOutcome] = useState<AnswerOutcome>('correct');
  const [showExitDialog, setShowExitDialog] = useState(false);
  const [activeQuestions, setActiveQuestions] = useState<SlangQuestion[]>(() =>
    buildShuffledMatchQuestions('genz-vs-milenial', loadPersistedState().difficulty),
  );

  const currentQuestion = activeQuestions[questionIndex];
  const isTiebreaker = questionIndex >= 10;

  // Unlock Web Audio on first user gesture and sync retro BGM with bgmEnabled
  useEffect(() => {
    const cleanup = initAudioLifecycle(() => bgmEnabledRef.current);
    return cleanup;
  }, []);

  useEffect(() => {
    syncBgm(bgmEnabled);
  }, [bgmEnabled]);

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
      hapticWrong(hapticsEnabled);
      if (currentQuestion.targetPlayer === 'p1') setP1Streak(0);
      else setP2Streak(0);
      setLastPointsEarned(0);
      setLastSpeedBonus(0);
      setLastStreakBonus(0);
      setPersisted(markWordLearned(currentQuestion.id));
      setOutcome('timeout');
      setPhase('result');
      return;
    }

    if (secondsLeft <= 3) {
      playTickUrgent(soundEnabled);
      hapticUrgent(hapticsEnabled);
    } else {
      playTickNormal(soundEnabled);
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [phase, timerSeconds, secondsLeft, showExitDialog, selectedOption, soundEnabled, hapticsEnabled]);

  const resetToHome = () => {
    playClick(soundEnabled);
    setPhase('home');
    setQuestionIndex(0);
    setP1Score(0);
    setP2Score(0);
    setP1Streak(0);
    setP2Streak(0);
    setP1LifelineLeft(1);
    setP2LifelineLeft(1);
    setEliminatedOptions([]);
    setLastPointsEarned(0);
    setLastSpeedBonus(0);
    setLastStreakBonus(0);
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
    setActiveQuestions(buildShuffledMatchQuestions(gameMode, difficulty));
    setQuestionIndex(0);
    setP1Score(0);
    setP2Score(0);
    setP1Streak(0);
    setP2Streak(0);
    setP1LifelineLeft(1);
    setP2LifelineLeft(1);
    setEliminatedOptions([]);
    setLastPointsEarned(0);
    setLastSpeedBonus(0);
    setLastStreakBonus(0);
    setSecondsLeft(timerSeconds);
    setSelectedOption(null);
    setShowExitDialog(false);
    setPhase('pass');
  };

  const handleSelectMode = (mode: GameMode) => {
    playClick(soundEnabled);
    setGameMode(mode);
    setActiveQuestions(buildShuffledMatchQuestions(mode, difficulty));
    const profile = getProfileForMode(persisted, mode);
    setP1Name(profile.p1Name);
    setP2Name(profile.p2Name);
    setP1Avatar(profile.p1Avatar);
    setP2Avatar(profile.p2Avatar);
    setPhase('setup');
  };

  const handleUseLifeline = () => {
    if (selectedOption !== null || eliminatedOptions.length > 0) return;
    const isP1 = currentQuestion.targetPlayer === 'p1';
    const remaining = isP1 ? p1LifelineLeft : p2LifelineLeft;
    if (remaining <= 0) return;

    const wrongIndices = [0, 1, 2, 3].filter((idx) => idx !== currentQuestion.correctIndex);
    // Pick 2 random wrong indices to eliminate
    for (let i = wrongIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
    }
    playPop(soundEnabled);
    setEliminatedOptions(wrongIndices.slice(0, 2));
    if (isP1) setP1LifelineLeft((n) => n - 1);
    else setP2LifelineLeft((n) => n - 1);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null || eliminatedOptions.includes(optionIdx)) return;
    playClick(soundEnabled);
    hapticTap(hapticsEnabled);
    setSelectedOption(optionIdx);

    const isCorrect = optionIdx === currentQuestion.correctIndex;
    const capturedSeconds = secondsLeft;
    const usedLifeline = eliminatedOptions.length > 0;

    window.setTimeout(() => {
      if (isCorrect) {
        const isP1 = currentQuestion.targetPlayer === 'p1';
        const nextStreak = (isP1 ? p1Streak : p2Streak) + 1;
        const speedBonus =
          timerSeconds > 0
            ? capturedSeconds >= Math.ceil(timerSeconds * 0.7)
              ? 30
              : capturedSeconds >= Math.ceil(timerSeconds * 0.4)
                ? 15
                : 0
            : 0;
        const streakBonus = nextStreak >= 2 ? Math.min(50, (nextStreak - 1) * 25) : 0;
        const basePoints = usedLifeline ? 70 : 100;
        const earned = basePoints + speedBonus + streakBonus;

        if (isP1) {
          setP1Streak(nextStreak);
          setP1Score((s) => s + earned);
        } else {
          setP2Streak(nextStreak);
          setP2Score((s) => s + earned);
        }
        setLastPointsEarned(earned);
        setLastSpeedBonus(speedBonus);
        setLastStreakBonus(streakBonus);
        playCorrect(soundEnabled);
        hapticCorrect(hapticsEnabled);
        setOutcome('correct');
      } else {
        if (currentQuestion.targetPlayer === 'p1') setP1Streak(0);
        else setP2Streak(0);
        setLastPointsEarned(0);
        setLastSpeedBonus(0);
        setLastStreakBonus(0);
        playWrong(soundEnabled);
        hapticWrong(hapticsEnabled);
        setOutcome('wrong');
      }
      setPersisted(markWordLearned(currentQuestion.id));
      setPhase('result');
    }, 240);
  };

  const handleNextAfterResult = () => {
    if (questionIndex + 1 >= activeQuestions.length) {
      if (p1Score === p2Score) {
        playClick(soundEnabled);
        const tiePair = drawTiebreakerPair(
          gameMode,
          difficulty,
          activeQuestions.map((q) => q.id),
        );
        setActiveQuestions((prev) => [...prev, ...tiePair]);
        setQuestionIndex((prev) => prev + 1);
        setSecondsLeft(timerSeconds);
        setSelectedOption(null);
        setEliminatedOptions([]);
        setPhase('pass');
        return;
      }
      playWinner(soundEnabled, false);
      hapticWinner(hapticsEnabled);
      setPersisted(recordMatchResult(p1Score, p2Score));
      setPhase('winner');
      return;
    }
    playClick(soundEnabled);
    setQuestionIndex((prev) => prev + 1);
    setSecondsLeft(timerSeconds);
    setSelectedOption(null);
    setEliminatedOptions([]);
    setPhase('pass');
  };

  return (
    <main className="min-h-dvh w-full bg-[#FFF6E5] text-[#1F1B2E]">
      {phase === 'home' && (
        <HomeScreen
          onSelectMode={handleSelectMode}
          soundEnabled={soundEnabled}
          bgmEnabled={bgmEnabled}
          hapticsEnabled={hapticsEnabled}
          learnedWordIds={persisted.learnedWordIds}
          onToggleSound={() => {
            const next = !soundEnabled;
            setSoundEnabled(next);
            setPersisted(saveSoundPreference(next));
            if (next) playClick(true);
          }}
          onToggleBgm={() => {
            const next = !bgmEnabled;
            setBgmEnabled(next);
            setPersisted(saveBgmPreference(next));
            playPop(soundEnabled);
          }}
          onToggleHaptics={() => {
            const next = !hapticsEnabled;
            setHapticsEnabled(next);
            setPersisted(saveHapticsPreference(next));
            if (next) hapticTap(true);
            playPop(soundEnabled);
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
          difficulty={difficulty}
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
          onSelectDifficulty={(diff) => {
            playPop(soundEnabled);
            setDifficulty(diff);
            setPersisted(saveDifficultyPreference(diff));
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
          isTiebreaker={isTiebreaker}
          onReady={() => {
            playTurnReady(soundEnabled);
            setSecondsLeft(timerSeconds);
            setSelectedOption(null);
            setEliminatedOptions([]);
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
          isTiebreaker={isTiebreaker}
          p1Name={p1Name}
          p2Name={p2Name}
          p1Avatar={p1Avatar}
          p2Avatar={p2Avatar}
          p1Score={p1Score}
          p2Score={p2Score}
          p1Streak={p1Streak}
          p2Streak={p2Streak}
          secondsLeft={secondsLeft}
          timerSeconds={timerSeconds}
          selectedOption={selectedOption}
          eliminatedOptions={eliminatedOptions}
          lifelineLeft={currentQuestion.targetPlayer === 'p1' ? p1LifelineLeft : p2LifelineLeft}
          onUseLifeline={handleUseLifeline}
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
          p1Streak={p1Streak}
          p2Streak={p2Streak}
          pointsEarned={lastPointsEarned}
          speedBonus={lastSpeedBonus}
          streakBonus={lastStreakBonus}
          isLastQuestion={questionIndex + 1 >= activeQuestions.length && p1Score !== p2Score}
          nextLabel={
            questionIndex + 1 >= activeQuestions.length
              ? p1Score === p2Score
                ? 'Babak Penentu!'
                : 'Lihat Pemenang'
              : 'Lanjut'
          }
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
          difficulty={difficulty}
          p1Name={p1Name}
          p2Name={p2Name}
          p1Avatar={p1Avatar}
          p2Avatar={p2Avatar}
          p1Score={p1Score}
          p2Score={p2Score}
          highScore={persisted.highScore}
          wonByTiebreaker={activeQuestions.length > 10}
          onPlayAgain={startFreshMatch}
          onHome={resetToHome}
        />
      )}
    </main>
  );
}
