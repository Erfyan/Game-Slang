import React from 'react';
import { CheckIcon, ClockAlertIcon, CrossIcon, PlayerAvatar } from './Illustrations';
import { GameMode, PlayerId } from '../data/slangData';

export type ButtonState = 'normal' | 'ditekan' | 'dipilih' | 'benar' | 'salah' | 'nonaktif';

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'p1' | 'p2' | 'ink' | 'cream' | 'danger';
  forcedState?: 'normal' | 'ditekan' | 'nonaktif';
  fullWidth?: boolean;
}

/**
 * Tombol Utama: minimal touch target 52px (>= 48px), tactile retro 3D border.
 */
export function PrimaryButton({
  children,
  variant = 'p1',
  forcedState,
  fullWidth = true,
  disabled,
  className = '',
  ...rest
}: PrimaryButtonProps) {
  const isDisabled = disabled || forcedState === 'nonaktif';
  const isPressed = forcedState === 'ditekan';

  const variantStyles: Record<NonNullable<PrimaryButtonProps['variant']>, string> = {
    p1: 'bg-[#6C3BD1] text-white border-[#1F1B2E]',
    p2: 'bg-[#F28C28] text-[#1F1B2E] border-[#1F1B2E]',
    ink: 'bg-[#1F1B2E] text-white border-[#1F1B2E]',
    cream: 'bg-[#FFF6E5] text-[#1F1B2E] border-[#1F1B2E]',
    danger: 'bg-[#C0362C] text-white border-[#1F1B2E]',
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      className={[
        'font-display inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[16px] border-2 px-6 py-3 text-[18px] font-bold tracking-wide transition-all duration-150 select-none',
        fullWidth ? 'w-full' : '',
        isDisabled
          ? 'cursor-not-allowed border-[#B8B0C4] bg-[#E5DEC9] text-[#6B6378] shadow-none'
          : `${variantStyles[variant]} cursor-pointer ${
              isPressed
                ? 'translate-y-[3px] shadow-none'
                : 'shadow-[0_4px_0_#1F1B2E] hover:brightness-105 active:translate-y-[3px] active:shadow-none'
            }`,
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </button>
  );
}

interface AnswerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  letter: string;
  label: string;
  state?: ButtonState;
}

/**
 * Tombol Jawaban: supports all 6 states (normal, ditekan, dipilih, benar, salah, nonaktif).
 * Status is always communicated with BOTH icon + text + color (WCAG AA).
 */
export function AnswerButton({
  letter,
  label,
  state = 'normal',
  disabled,
  className = '',
  ...rest
}: AnswerButtonProps) {
  const isDisabled = disabled || state === 'nonaktif';

  const stateClasses: Record<ButtonState, string> = {
    normal:
      'bg-white text-[#1F1B2E] border-[#1F1B2E] shadow-[0_3px_0_#1F1B2E] hover:bg-[#FFFDF8] active:translate-y-[2px] active:shadow-none',
    ditekan: 'bg-[#F3EBD8] text-[#1F1B2E] border-[#1F1B2E] translate-y-[2px] shadow-none',
    dipilih: 'bg-[#EFE8FF] text-[#1F1B2E] border-[#6C3BD1] ring-2 ring-[#6C3BD1] shadow-[0_3px_0_#6C3BD1]',
    benar: 'bg-[#1E7F4F] text-white border-[#1F1B2E] shadow-[0_3px_0_#1F1B2E]',
    salah: 'bg-[#C0362C] text-white border-[#1F1B2E] shadow-[0_3px_0_#1F1B2E]',
    nonaktif: 'bg-[#EFE8D8] text-[#6B6378] border-[#C9C0AE] shadow-none cursor-not-allowed',
  };

  const badgeClasses: Record<ButtonState, string> = {
    normal: 'bg-[#FFF6E5] text-[#1F1B2E] border-[#1F1B2E]',
    ditekan: 'bg-[#FFE082] text-[#1F1B2E] border-[#1F1B2E]',
    dipilih: 'bg-[#6C3BD1] text-white border-[#1F1B2E]',
    benar: 'bg-white text-[#1E7F4F] border-[#1F1B2E]',
    salah: 'bg-white text-[#C0362C] border-[#1F1B2E]',
    nonaktif: 'bg-[#E2DAC8] text-[#6B6378] border-[#C9C0AE]',
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      className={[
        'flex min-h-[54px] w-full items-center gap-3 rounded-[16px] border-2 px-3.5 py-2.5 text-left transition-all duration-150 select-none',
        isDisabled ? 'cursor-not-allowed' : 'cursor-pointer',
        stateClasses[state],
        className,
      ].join(' ')}
      {...rest}
    >
      <span
        className={[
          'font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 text-sm font-bold',
          badgeClasses[state],
        ].join(' ')}
      >
        {letter}
      </span>
      <span className="flex-1 text-[16px] leading-snug font-bold">{label}</span>
      {state === 'benar' && (
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-xs font-extrabold text-white">
          <CheckIcon className="h-4 w-4" />
          Benar
        </span>
      )}
      {state === 'salah' && (
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-xs font-extrabold text-white">
          <CrossIcon className="h-4 w-4" />
          Salah
        </span>
      )}
    </button>
  );
}

/**
 * Kartu: 20px border radius, crisp retro border & warm surface.
 */
export function GameCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        'rounded-[20px] border-2 border-[#1F1B2E] bg-white p-4 shadow-[0_4px_0_#1F1B2E]',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}

/**
 * Timer Lingkaran (10 detik). Changes color to #C0362C + pulses in the last 3 seconds.
 */
export function CircularTimer({
  secondsLeft,
  totalSeconds = 10,
}: {
  secondsLeft: number;
  totalSeconds?: number;
}) {
  const isUrgent = secondsLeft <= 3;
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(1, secondsLeft / totalSeconds));
  const dashOffset = circumference * (1 - progress);

  return (
    <div
      className={[
        'inline-flex items-center gap-2 rounded-full border-2 px-3 py-1.5 transition-colors duration-200',
        isUrgent
          ? 'animate-timer-urgent border-[#C0362C] bg-[#FDECEA] text-[#C0362C]'
          : 'border-[#1F1B2E] bg-white text-[#1F1B2E]',
      ].join(' ')}
      role="timer"
      aria-label={`Sisa waktu ${secondsLeft} detik`}
    >
      <div className="relative flex h-10 w-10 items-center justify-center">
        <svg className="h-10 w-10 -rotate-90" viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="26" r={radius} fill="none" stroke="#E8DFCE" strokeWidth="5" />
          <circle
            cx="26"
            cy="26"
            r={radius}
            fill="none"
            stroke={isUrgent ? '#C0362C' : '#6C3BD1'}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-300 ease-linear"
          />
        </svg>
        <span className="font-display absolute text-[15px] font-bold">{secondsLeft}</span>
      </div>
      <div className="pr-1 text-left">
        <div className="flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider">
          {isUrgent && <ClockAlertIcon className="h-3.5 w-3.5" />}
          <span>{isUrgent ? 'Cepat!' : 'Waktu'}</span>
        </div>
        <div className="text-xs font-bold">{secondsLeft} dtk</div>
      </div>
    </div>
  );
}

/**
 * Papan Skor: displays P1 (Ungu) vs P2 (Oranye) with active turn highlight & score pop.
 */
export function ScoreBoard({
  p1Name,
  p2Name,
  p1Avatar,
  p2Avatar,
  p1Score,
  p2Score,
  p1Streak = 0,
  p2Streak = 0,
  activePlayer,
  popPlayer,
  mode = 'genz-vs-milenial',
}: {
  p1Name: string;
  p2Name: string;
  p1Avatar: string;
  p2Avatar: string;
  p1Score: number;
  p2Score: number;
  p1Streak?: number;
  p2Streak?: number;
  activePlayer?: PlayerId;
  popPlayer?: PlayerId | null;
  mode?: GameMode;
}) {
  const p1Role = mode === 'anak-muda-versus' ? 'Pemain 1' : 'Anak (P1)';
  const p2Role = mode === 'anak-muda-versus' ? 'Pemain 2' : 'Ortu (P2)';

  return (
    <div className="grid grid-cols-2 gap-2">
      <div
        className={[
          'flex items-center gap-2 rounded-[16px] border-2 px-2.5 py-2 transition-all',
          activePlayer === 'p1'
            ? 'border-[#1F1B2E] bg-[#6C3BD1] text-white shadow-[0_3px_0_#1F1B2E]'
            : 'border-[#1F1B2E]/25 bg-white text-[#1F1B2E]',
        ].join(' ')}
      >
        <PlayerAvatar avatarId={p1Avatar} player="p1" size={32} />
        <div className="min-w-0 flex-1">
          <div className="truncate text-xs font-extrabold">{p1Name || 'Anak'}</div>
          <div className="flex items-center gap-1 text-[11px] opacity-85">
            <span>{p1Role}</span>
            {p1Streak >= 2 && (
              <span className="rounded-full bg-[#FFE082] px-1.5 py-0 text-[10px] font-extrabold text-[#1F1B2E]">
                {p1Streak}x
              </span>
            )}
          </div>
        </div>
        <div
          className={[
            'font-display rounded-xl px-2 py-0.5 text-lg font-bold',
            activePlayer === 'p1' ? 'bg-white/20 text-white' : 'bg-[#EFE8FF] text-[#6C3BD1]',
            popPlayer === 'p1' ? 'animate-score-pop' : '',
          ].join(' ')}
        >
          {p1Score}
        </div>
      </div>

      <div
        className={[
          'flex items-center gap-2 rounded-[16px] border-2 px-2.5 py-2 transition-all',
          activePlayer === 'p2'
            ? 'border-[#1F1B2E] bg-[#F28C28] text-[#1F1B2E] shadow-[0_3px_0_#1F1B2E]'
            : 'border-[#1F1B2E]/25 bg-white text-[#1F1B2E]',
        ].join(' ')}
      >
        <PlayerAvatar avatarId={p2Avatar} player="p2" size={32} />
        <div className="min-w-0 flex-1">
          <div className="truncate text-xs font-extrabold">{p2Name || 'Orang Tua'}</div>
          <div className="flex items-center gap-1 text-[11px] opacity-85">
            <span>{p2Role}</span>
            {p2Streak >= 2 && (
              <span className="rounded-full bg-[#1F1B2E] px-1.5 py-0 text-[10px] font-extrabold text-[#FFE082]">
                {p2Streak}x
              </span>
            )}
          </div>
        </div>
        <div
          className={[
            'font-display rounded-xl px-2 py-0.5 text-lg font-bold',
            activePlayer === 'p2' ? 'bg-[#1F1B2E] text-white' : 'bg-[#FFF0DC] text-[#1F1B2E]',
            popPlayer === 'p2' ? 'animate-score-pop' : '',
          ].join(' ')}
        >
          {p2Score}
        </div>
      </div>
    </div>
  );
}

/**
 * Indikator Soal: Soal X/10 + 10 mini dots showing P1/P2 turns.
 */
export function QuestionIndicator({
  currentIndex,
  total = 10,
  isTiebreaker = false,
}: {
  currentIndex: number;
  total?: number;
  isTiebreaker?: boolean;
}) {
  if (isTiebreaker) {
    const tieRound = Math.floor((currentIndex - 10) / 2) + 1;
    const isP1 = currentIndex % 2 === 0;
    return (
      <div className="flex items-center gap-2">
        <span className="font-display rounded-full border-2 border-[#1F1B2E] bg-[#C0362C] px-3 py-1 text-xs font-bold text-white">
          Babak Penentu #{tieRound}
        </span>
        <span
          className={[
            'font-display rounded-full border-2 border-[#1F1B2E] px-2.5 py-0.5 text-[11px] font-bold',
            isP1 ? 'bg-[#6C3BD1] text-white' : 'bg-[#F28C28] text-[#1F1B2E]',
          ].join(' ')}
        >
          {isP1 ? 'P1' : 'P2'}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="font-display rounded-full border-2 border-[#1F1B2E] bg-[#FFE082] px-3 py-1 text-xs font-bold text-[#1F1B2E]">
        Soal {currentIndex + 1}/{total}
      </span>
      <div className="flex items-center gap-1" aria-hidden="true">
        {Array.from({ length: total }).map((_, idx) => {
          const isCurrent = idx === currentIndex;
          const isPast = idx < currentIndex;
          const isP1 = idx % 2 === 0;
          return (
            <span
              key={idx}
              className={[
                'h-2 rounded-full transition-all duration-200',
                isCurrent
                  ? `w-4 border border-[#1F1B2E] ${isP1 ? 'bg-[#6C3BD1]' : 'bg-[#F28C28]'}`
                  : isPast
                    ? `w-2 ${isP1 ? 'bg-[#6C3BD1]/60' : 'bg-[#F28C28]/70'}`
                    : 'w-2 bg-[#E2D7C1]',
              ].join(' ')}
            />
          );
        })}
      </div>
    </div>
  );
}

/**
 * Dialog Konfirmasi Keluar: "Yakin berhenti? Skor akan hilang."
 */
export function ExitConfirmDialog({
  onCancel,
  onConfirm,
}: {
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#1F1B2E]/60 p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-dialog-title"
    >
      <GameCard className="animate-card-flip w-full max-w-[326px] bg-[#FFF6E5] p-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#1F1B2E] bg-[#FDECEA] text-[#C0362C]">
          <CrossIcon className="h-6 w-6" />
        </div>
        <h2 id="exit-dialog-title" className="font-display text-2xl font-bold text-[#1F1B2E]">
          Yakin berhenti?
        </h2>
        <p className="mt-2 text-[16px] font-semibold text-[#4A4358]">
          Yakin berhenti? Skor akan hilang.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <PrimaryButton variant="p1" onClick={onCancel}>
            Lanjut Main
          </PrimaryButton>
          <PrimaryButton variant="danger" onClick={onConfirm}>
            Ya, Keluar
          </PrimaryButton>
        </div>
      </GameCard>
    </div>
  );
}

/**
 * Confetti burst for Pemenang screen
 */
export function ConfettiBurst() {
  const pieces = [
    { left: '8%', delay: '0ms', color: '#6C3BD1', size: 'w-2.5 h-4' },
    { left: '18%', delay: '180ms', color: '#F28C28', size: 'w-3 h-3 rounded-full' },
    { left: '28%', delay: '80ms', color: '#1E7F4F', size: 'w-2.5 h-4' },
    { left: '40%', delay: '260ms', color: '#FFE082', size: 'w-3 h-3' },
    { left: '52%', delay: '40ms', color: '#6C3BD1', size: 'w-3 h-3 rounded-full' },
    { left: '64%', delay: '220ms', color: '#F28C28', size: 'w-2.5 h-4' },
    { left: '76%', delay: '120ms', color: '#1E7F4F', size: 'w-3 h-3' },
    { left: '88%', delay: '300ms', color: '#FFE082', size: 'w-2.5 h-4' },
  ];

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] overflow-hidden" aria-hidden="true">
      {pieces.map((p, idx) => (
        <span
          key={idx}
          style={{ left: p.left, animationDelay: p.delay, backgroundColor: p.color }}
          className={`animate-confetti absolute top-2 border border-[#1F1B2E]/40 ${p.size}`}
        />
      ))}
    </div>
  );
}
