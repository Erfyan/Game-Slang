import React, { useState } from 'react';
import { playClick, playPop } from '../utils/sound';
import { TimerOption } from '../utils/storage';
import {
  ANAK_MUDA_QUESTIONS,
  DifficultyLevel,
  GameMode,
  P1_AVATARS,
  P2_AVATARS,
  PlayerId,
  SLANG_QUESTIONS,
  SlangQuestion,
  YOUTH_AVATARS,
} from '../data/slangData';
import { shareScorePhoto } from '../utils/shareScoreImage';
import {
  BookIcon,
  CassetteIcon,
  CheckIcon,
  ClockAlertIcon,
  CrossIcon,
  ModeAnakMudaIllustration,
  ModeGenZMilenialIllustration,
  PlayerAvatar,
  QuestionMarkIcon,
  SoundOffIcon,
  SoundOnIcon,
  TieHandshakeIcon,
  TrophyIcon,
} from './Illustrations';
import {
  AnswerButton,
  ButtonState,
  CircularTimer,
  ConfettiBurst,
  ExitConfirmDialog,
  GameCard,
  PrimaryButton,
  QuestionIndicator,
  ScoreBoard,
} from './GameUI';

export function PhoneFrame({
  children,
  bgClass = 'bg-[#FFF6E5]',
  className = '',
}: {
  children: React.ReactNode;
  bgClass?: string;
  className?: string;
}) {
  return (
    <div
      className={[
        'relative flex min-h-dvh w-full flex-col overflow-x-hidden',
        bgClass,
        className,
      ].join(' ')}
    >
      <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col">
        {children}
      </div>
    </div>
  );
}

/**
 * 1. BERANDA / MENU UTAMA (Mobile, satu layar tanpa scroll)
 */
export function HomeScreen({
  onSelectMode,
  onStart,
  soundEnabled: controlledSound,
  bgmEnabled: controlledBgm,
  hapticsEnabled: controlledHaptics,
  onToggleSound,
  onToggleBgm,
  onToggleHaptics,
  initialSheet = null,
  learnedWordIds = [],
}: {
  onSelectMode?: (mode: GameMode) => void;
  onStart?: () => void;
  soundEnabled?: boolean;
  bgmEnabled?: boolean;
  hapticsEnabled?: boolean;
  onToggleSound?: () => void;
  onToggleBgm?: () => void;
  onToggleHaptics?: () => void;
  initialSheet?: 'how-to' | 'dictionary' | 'audio' | null;
  learnedWordIds?: number[];
}) {
  const [localSound, setLocalSound] = useState(true);
  const [localBgm, setLocalBgm] = useState(true);
  const [localHaptics, setLocalHaptics] = useState(true);
  const [activeSheet, setActiveSheet] = useState<'how-to' | 'dictionary' | 'audio' | null>(initialSheet);
  const [dictFilter, setDictFilter] = useState<'all' | '90s' | 'kekinian'>('all');
  const [dictSearch, setDictSearch] = useState('');

  const isSoundOn = controlledSound ?? localSound;
  const isBgmOn = controlledBgm ?? localBgm;
  const isHapticsOn = controlledHaptics ?? localHaptics;
  const isAnyAudioOn = isSoundOn || isBgmOn;

  const handleToggleSound = () => {
    if (onToggleSound) onToggleSound();
    else setLocalSound((s) => !s);
  };
  const handleToggleBgm = () => {
    if (onToggleBgm) onToggleBgm();
    else setLocalBgm((b) => !b);
  };
  const handleToggleHaptics = () => {
    if (onToggleHaptics) onToggleHaptics();
    else setLocalHaptics((h) => !h);
  };

  const handlePickMode = (mode: GameMode) => {
    if (onSelectMode) onSelectMode(mode);
    else if (mode === 'genz-vs-milenial' && onStart) onStart();
  };

  const allSlang = [
    ...SLANG_QUESTIONS.map((q) => ({ ...q, group: q.targetPlayer === 'p1' ? '90s' as const : 'kekinian' as const })),
    ...ANAK_MUDA_QUESTIONS.map((q) => ({ ...q, group: 'kekinian' as const })),
  ];
  const normalizedQuery = dictSearch.trim().toLowerCase();
  const filteredSlang = allSlang.filter((item) => {
    const matchesGroup = dictFilter === 'all' ? true : item.group === dictFilter;
    if (!matchesGroup) return false;
    if (!normalizedQuery) return true;
    return (
      item.word.toLowerCase().includes(normalizedQuery) ||
      item.meaning.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <PhoneFrame bgClass="bg-[#FFF6E5]">
      <div className="flex flex-1 flex-col justify-between p-5">
        {/* Atas: Tombol Audio & Getar + BrandLogo + Tagline pill putih */}
        <div className="relative flex flex-col items-center pt-1 text-center">
          <button
            type="button"
            onClick={() => {
              playClick(isSoundOn);
              setActiveSheet('audio');
            }}
            aria-label="Pengaturan Audio dan Getar"
            className="absolute top-0 right-0 flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-2xl border-2 border-[#1F1B2E] bg-white text-[#1F1B2E] shadow-[0_3px_0_#1F1B2E] transition-all active:translate-y-[2px] active:shadow-none"
          >
            {isAnyAudioOn ? <SoundOnIcon className="h-5 w-5" /> : <SoundOffIcon className="h-5 w-5" />}
          </button>

          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#1F1B2E] bg-[#FFE082] px-3.5 py-1 shadow-[0_2px_0_#1F1B2E]">
            <CassetteIcon className="h-4 w-4 text-[#1F1B2E]" />
            <span className="font-display text-[11px] font-bold tracking-wider text-[#1F1B2E] uppercase">
              Tebak Slang Keluarga
            </span>
          </div>
          <h1 className="font-display mt-2 text-[30px] leading-[1.05] font-bold tracking-tight text-[#1F1B2E]">
            Kamus Dua <span className="text-[#6C3BD1]">Generasi</span>
          </h1>
          <div className="mt-2 rounded-full border-2 border-[#1F1B2E] bg-white px-4 py-1 shadow-[0_3px_0_#1F1B2E]">
            <p className="font-display text-[14px] font-semibold text-[#1F1B2E]">
              &ldquo;Beda zaman, tetap nyambung&rdquo;
            </p>
          </div>
        </div>

        {/* Tengah: Pilih Mode Main + 2 Kartu Mode Besar */}
        <div className="my-2 flex flex-col gap-3">
          <h2 className="font-display text-center text-[15px] font-bold tracking-wide text-[#4A4358] uppercase">
            Pilih Mode Main
          </h2>

          {/* Mode A: Gen Z vs Milenial */}
          <button
            type="button"
            onClick={() => handlePickMode('genz-vs-milenial')}
            className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-[20px] border-2 border-[#1F1B2E] bg-white text-left shadow-[0_3px_0_#1F1B2E] transition-all duration-150 hover:scale-[1.015] active:translate-y-[3px] active:shadow-none"
          >
            {/* Setengah ungu #6C3BD1, setengah oranye #F28C28 */}
            <div className="grid h-3 w-full grid-cols-2 border-b-2 border-[#1F1B2E]">
              <div className="bg-[#6C3BD1]" />
              <div className="bg-[#F28C28]" />
            </div>
            <div className="flex items-center gap-3 p-3.5">
              <ModeGenZMilenialIllustration />
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-[20px] leading-tight font-bold text-[#1F1B2E]">
                  Gen Z vs Milenial
                </h3>
                <p className="mt-1 text-[13px] leading-snug font-bold text-[#4A4358]">
                  Anak tebak slang 90-an, Orang Tua tebak slang kekinian
                </p>
                <div className="mt-2 inline-flex items-center rounded-full bg-[#EFE8FF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#6C3BD1]">
                  2 Pemain • 10 Soal
                </div>
              </div>
            </div>
          </button>

          {/* Mode B: Anak Muda Versus (BARU!) */}
          <button
            type="button"
            onClick={() => handlePickMode('anak-muda-versus')}
            className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-[20px] border-2 border-[#1F1B2E] bg-[#FFE082] p-3.5 text-left shadow-[0_3px_0_#1F1B2E] transition-all duration-150 hover:scale-[1.015] active:translate-y-[3px] active:shadow-none"
          >
            {/* Lencana pita BARU! */}
            <span className="animate-badge-pulse font-display absolute top-2.5 right-2.5 rounded-full border-2 border-[#1F1B2E] bg-[#6C3BD1] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-white shadow-[0_2px_0_#1F1B2E]">
              BARU!
            </span>
            <div className="flex items-center gap-3 pt-1">
              <ModeAnakMudaIllustration />
              <div className="min-w-0 flex-1 pr-6">
                <h3 className="font-display text-[20px] leading-tight font-bold text-[#1F1B2E]">
                  Anak Muda Versus
                </h3>
                <p className="mt-1 text-[13px] leading-snug font-bold text-[#1F1B2E]/85">
                  Duel sesama anak muda! Siapa paling update soal slang kekinian?
                </p>
                <div className="mt-2 inline-flex items-center rounded-full border border-[#1F1B2E]/25 bg-white/85 px-2.5 py-0.5 text-[11px] font-extrabold text-[#1F1B2E]">
                  2 Pemain • 10 Soal • Slang Gen Z &amp; Alpha
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Bawah: Baris tombol sekunder outline */}
        <div className="grid grid-cols-2 gap-3 pb-1">
          <button
            type="button"
            onClick={() => {
              playClick(isSoundOn);
              setActiveSheet('how-to');
            }}
            className="font-display flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-[16px] border-2 border-[#1F1B2E] bg-white px-3 py-2.5 text-[15px] font-bold text-[#1F1B2E] shadow-[0_3px_0_#1F1B2E] transition-all active:translate-y-[2px] active:shadow-none"
          >
            <QuestionMarkIcon className="h-5 w-5 text-[#6C3BD1]" />
            <span>Cara Main</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClick(isSoundOn);
              setActiveSheet('dictionary');
            }}
            className="font-display flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-[16px] border-2 border-[#1F1B2E] bg-white px-3 py-2.5 text-[15px] font-bold text-[#1F1B2E] shadow-[0_3px_0_#1F1B2E] transition-all active:translate-y-[2px] active:shadow-none"
          >
            <BookIcon className="h-5 w-5 text-[#F28C28]" />
            <span>Kamus Slang</span>
          </button>
        </div>
      </div>

      {/* Bottom Sheet: Audio & Getar */}
      {activeSheet === 'audio' && (
        <div
          className="fixed inset-0 z-30 flex items-end justify-center bg-[#1F1B2E]/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="audio-title"
        >
          <div className="animate-card-flip w-full max-w-[480px] rounded-t-[24px] border-t-2 border-[#1F1B2E] bg-[#FFF6E5] p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 id="audio-title" className="font-display text-2xl font-bold text-[#1F1B2E]">
                Audio &amp; Getar
              </h2>
              <button
                type="button"
                onClick={() => {
                  playClick(isSoundOn);
                  setActiveSheet(null);
                }}
                aria-label="Tutup Pengaturan Audio"
                className="flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-2xl border-2 border-[#1F1B2E] bg-white text-[#1F1B2E]"
              >
                <CrossIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3">
              {[
                {
                  label: 'Musik Latar (BGM)',
                  desc: 'Melodi retro 90-an selama bermain',
                  enabled: isBgmOn,
                  onToggle: handleToggleBgm,
                },
                {
                  label: 'Efek Suara (SFX)',
                  desc: 'Klik tombol, detak timer, & hasil jawaban',
                  enabled: isSoundOn,
                  onToggle: handleToggleSound,
                },
                {
                  label: 'Getar (Haptic)',
                  desc: 'Getaran singkat saat tap & detik kritis di HP',
                  enabled: isHapticsOn,
                  onToggle: handleToggleHaptics,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-3 rounded-[16px] border-2 border-[#1F1B2E] bg-white p-3.5"
                >
                  <div>
                    <div className="font-display text-base font-bold text-[#1F1B2E]">
                      {item.label}
                    </div>
                    <p className="text-xs font-semibold text-[#4A4358]">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={item.enabled}
                    onClick={item.onToggle}
                    className={[
                      'font-display min-h-[40px] min-w-[72px] cursor-pointer rounded-xl border-2 border-[#1F1B2E] px-3 text-xs font-bold transition-all',
                      item.enabled
                        ? 'bg-[#1E7F4F] text-white shadow-[0_2px_0_#1F1B2E]'
                        : 'bg-[#EFE8D8] text-[#6B6378]',
                    ].join(' ')}
                  >
                    {item.enabled ? 'Aktif' : 'Mati'}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <PrimaryButton
                variant="p1"
                onClick={() => {
                  playClick(isSoundOn);
                  setActiveSheet(null);
                }}
              >
                Simpan
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Sheet: Cara Main */}
      {activeSheet === 'how-to' && (
        <div
          className="fixed inset-0 z-30 flex items-end justify-center bg-[#1F1B2E]/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="howto-title"
        >
          <div className="animate-card-flip w-full max-w-[480px] rounded-t-[24px] border-t-2 border-[#1F1B2E] bg-[#FFF6E5] p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 id="howto-title" className="font-display text-2xl font-bold text-[#1F1B2E]">
                Cara Main
              </h2>
              <button
                type="button"
                onClick={() => {
                  playClick(isSoundOn);
                  setActiveSheet(null);
                }}
                aria-label="Tutup Cara Main"
                className="flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-2xl border-2 border-[#1F1B2E] bg-white text-[#1F1B2E]"
              >
                <CrossIcon className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3">
              {[
                {
                  num: '1',
                  title: 'Pilih Mode & Isi Nama',
                  desc: 'Main bareng di satu HP! Pilih mode lintas generasi atau duel anak muda.',
                  color: 'bg-[#6C3BD1] text-white',
                },
                {
                  num: '2',
                  title: 'Oper HP Bergantian',
                  desc: 'Setiap pemain dapat 5 soal bergantian. Jangan ngintip sebelum giliranmu ya!',
                  color: 'bg-[#F28C28] text-[#1F1B2E]',
                },
                {
                  num: '3',
                  title: 'Tebak dalam 10 Detik',
                  desc: 'Jawab cepat untuk +100 poin dan baca Cerita di Balik Kata bareng-bareng.',
                  color: 'bg-[#FFE082] text-[#1F1B2E]',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex items-start gap-3 rounded-[16px] border-2 border-[#1F1B2E] bg-white p-3.5"
                >
                  <span
                    className={`font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-[#1F1B2E] text-base font-bold ${step.color}`}
                  >
                    {step.num}
                  </span>
                  <div>
                    <div className="font-display text-base font-bold text-[#1F1B2E]">
                      {step.title}
                    </div>
                    <p className="text-sm font-semibold text-[#4A4358]">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <PrimaryButton
                variant="p1"
                onClick={() => {
                  playClick(isSoundOn);
                  setActiveSheet(null);
                }}
              >
                Siap, Mengerti!
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Sheet: Kamus Slang */}
      {activeSheet === 'dictionary' && (
        <div
          className="fixed inset-0 z-30 flex items-end justify-center bg-[#1F1B2E]/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dict-title"
        >
          <div className="animate-card-flip flex max-h-[82dvh] w-full max-w-[480px] flex-col rounded-t-[24px] border-t-2 border-[#1F1B2E] bg-[#FFF6E5] p-6">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 id="dict-title" className="font-display text-2xl font-bold text-[#1F1B2E]">
                  Kamus Slang
                </h2>
                <p className="text-xs font-bold text-[#6B6378]">
                  {allSlang.length} kata dari dua generasi
                  {learnedWordIds.length > 0 && ` • ${learnedWordIds.length} dipelajari`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playClick(isSoundOn);
                  setActiveSheet(null);
                }}
                aria-label="Tutup Kamus Slang"
                className="flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-2xl border-2 border-[#1F1B2E] bg-white text-[#1F1B2E]"
              >
                <CrossIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="mb-3 space-y-2">
              <label htmlFor="dict-search-input" className="sr-only">
                Cari kata slang atau artinya
              </label>
              <input
                id="dict-search-input"
                type="search"
                value={dictSearch}
                onChange={(e) => setDictSearch(e.target.value)}
                placeholder="Cari kata slang atau artinya..."
                className="min-h-[44px] w-full rounded-xl border-2 border-[#1F1B2E] bg-white px-3.5 text-sm font-bold text-[#1F1B2E] placeholder:font-semibold placeholder:text-[#8E849D]"
              />
              <div className="flex gap-2">
                {(
                  [
                    { id: 'all', label: 'Semua' },
                    { id: '90s', label: '90-an' },
                    { id: 'kekinian', label: 'Kekinian' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      playPop(isSoundOn);
                      setDictFilter(f.id);
                    }}
                    className={[
                      'font-display min-h-[38px] cursor-pointer rounded-xl border-2 border-[#1F1B2E] px-3 text-xs font-bold',
                      dictFilter === f.id
                        ? 'bg-[#6C3BD1] text-white'
                        : 'bg-white text-[#1F1B2E]',
                    ].join(' ')}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
              {filteredSlang.length === 0 ? (
                <div className="rounded-[16px] border-2 border-dashed border-[#1F1B2E]/35 bg-white/70 p-6 text-center">
                  <p className="font-display text-base font-bold text-[#1F1B2E]">
                    Kata tidak ditemukan
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#6B6378]">
                    Coba kata kunci lain atau ubah filter era.
                  </p>
                </div>
              ) : (
                filteredSlang.map((item) => {
                  const isLearned = learnedWordIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className="rounded-[16px] border-2 border-[#1F1B2E] bg-white p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-lg font-bold text-[#6C3BD1]">
                          {item.word}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {isLearned && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F4EC] px-2 py-0.5 text-[10px] font-extrabold text-[#1E7F4F]">
                              <CheckIcon className="h-3 w-3" />
                              Dipelajari
                            </span>
                          )}
                          <span
                            className={[
                              'rounded-full px-2.5 py-0.5 text-[11px] font-extrabold',
                              item.group === '90s'
                                ? 'bg-[#FFF0DC] text-[#1F1B2E]'
                                : 'bg-[#EFE8FF] text-[#6C3BD1]',
                            ].join(' ')}
                          >
                            {item.group === '90s' ? '90-an' : 'Kekinian'}
                          </span>
                        </div>
                      </div>
                      <p className="mt-1 text-sm font-bold text-[#1F1B2E]">{item.meaning}</p>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </PhoneFrame>
  );
}

/**
 * 2. ISI NAMA
 */
export function SetupNamesScreen({
  mode = 'genz-vs-milenial',
  p1Name,
  p2Name,
  p1Avatar,
  p2Avatar,
  timerSeconds = 10,
  difficulty = 'normal',
  onChangeP1Name,
  onChangeP2Name,
  onSelectP1Avatar,
  onSelectP2Avatar,
  onSelectTimer,
  onSelectDifficulty,
  onBack,
  onNext,
}: {
  mode?: GameMode;
  p1Name: string;
  p2Name: string;
  p1Avatar: string;
  p2Avatar: string;
  timerSeconds?: TimerOption;
  difficulty?: DifficultyLevel;
  onChangeP1Name?: (val: string) => void;
  onChangeP2Name?: (val: string) => void;
  onSelectP1Avatar?: (id: string) => void;
  onSelectP2Avatar?: (id: string) => void;
  onSelectTimer?: (sec: TimerOption) => void;
  onSelectDifficulty?: (diff: DifficultyLevel) => void;
  onBack?: () => void;
  onNext?: () => void;
}) {
  const canContinue = p1Name.trim().length > 0 && p2Name.trim().length > 0;
  const isYouthMode = mode === 'anak-muda-versus';
  const p1AvatarList = isYouthMode ? YOUTH_AVATARS : P1_AVATARS;
  const p2AvatarList = isYouthMode ? YOUTH_AVATARS : P2_AVATARS;

  return (
    <PhoneFrame bgClass="bg-[#FFF6E5]">
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              aria-label="Kembali ke beranda"
              className="flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-2xl border-2 border-[#1F1B2E] bg-white text-sm font-extrabold text-[#1F1B2E] shadow-[0_2px_0_#1F1B2E] active:translate-y-[2px] active:shadow-none"
            >
              &larr;
            </button>
            <span className="font-display rounded-full border-2 border-[#1F1B2E] bg-[#FFE082] px-3 py-1 text-xs font-bold text-[#1F1B2E]">
              {isYouthMode ? 'Anak Muda Versus' : '2 Pemain • 1 HP'}
            </span>
          </div>

          <h2 className="font-display mt-4 text-[32px] leading-tight font-bold text-[#1F1B2E]">
            Siapa yang main?
          </h2>
          <p className="mt-1 text-[16px] font-semibold text-[#4A4358]">
            Isi nama dan pilih stiker avatar kalian berdua.
          </p>

          {/* Kolom P1 */}
          <div className="mt-5 rounded-[20px] border-2 border-[#1F1B2E] bg-[#6C3BD1] p-4 text-white shadow-[0_4px_0_#1F1B2E]">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold">
                {isYouthMode ? 'Pemain 1' : 'Pemain 1 • Anak'}
              </span>
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-extrabold">
                {isYouthMode ? 'Slang Kekinian' : 'Tebak 90-an'}
              </span>
            </div>
            <label htmlFor="p1-input" className="sr-only">
              {isYouthMode ? 'Nama Pemain 1' : 'Nama Pemain 1 (Anak)'}
            </label>
            <input
              id="p1-input"
              type="text"
              maxLength={16}
              value={p1Name}
              onChange={(e) => onChangeP1Name?.(e.target.value)}
              placeholder={isYouthMode ? 'Contoh: Raka' : 'Contoh: Bima'}
              className="mt-2.5 min-h-[48px] w-full rounded-xl border-2 border-[#1F1B2E] bg-white px-3.5 text-[16px] font-bold text-[#1F1B2E] placeholder:font-semibold placeholder:text-[#8E849D]"
            />
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs font-extrabold text-white/90">Avatar:</span>
              <div className="flex flex-wrap gap-1.5">
                {p1AvatarList.map((av) => {
                  const active = p1Avatar === av.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => onSelectP1Avatar?.(av.id)}
                      aria-label={`Pilih avatar ${av.label}`}
                      aria-pressed={active}
                      className={[
                        'flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-2xl border-2 transition-all',
                        active
                          ? 'scale-105 border-[#1F1B2E] bg-[#FFE082] shadow-[0_2px_0_#1F1B2E]'
                          : 'border-white/40 bg-white/15 hover:bg-white/25',
                      ].join(' ')}
                    >
                      <PlayerAvatar avatarId={av.id} player="p1" size={34} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Kolom P2 */}
          <div className="mt-4 rounded-[20px] border-2 border-[#1F1B2E] bg-[#F28C28] p-4 text-[#1F1B2E] shadow-[0_4px_0_#1F1B2E]">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold">
                {isYouthMode ? 'Pemain 2' : 'Pemain 2 • Orang Tua'}
              </span>
              <span className="rounded-full bg-[#1F1B2E] px-2.5 py-0.5 text-xs font-extrabold text-white">
                {isYouthMode ? 'Slang Kekinian' : 'Tebak Gen Z'}
              </span>
            </div>
            <label htmlFor="p2-input" className="sr-only">
              {isYouthMode ? 'Nama Pemain 2' : 'Nama Pemain 2 (Orang Tua)'}
            </label>
            <input
              id="p2-input"
              type="text"
              maxLength={16}
              value={p2Name}
              onChange={(e) => onChangeP2Name?.(e.target.value)}
              placeholder={isYouthMode ? 'Contoh: Dinda' : 'Contoh: Mama'}
              className="mt-2.5 min-h-[48px] w-full rounded-xl border-2 border-[#1F1B2E] bg-white px-3.5 text-[16px] font-bold text-[#1F1B2E] placeholder:font-semibold placeholder:text-[#8E849D]"
            />
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs font-extrabold text-[#1F1B2E]">Avatar:</span>
              <div className="flex flex-wrap gap-1.5">
                {p2AvatarList.map((av) => {
                  const active = p2Avatar === av.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => onSelectP2Avatar?.(av.id)}
                      aria-label={`Pilih avatar ${av.label}`}
                      aria-pressed={active}
                      className={[
                        'flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-2xl border-2 transition-all',
                        active
                          ? 'scale-105 border-[#1F1B2E] bg-[#FFF6E5] shadow-[0_2px_0_#1F1B2E]'
                          : 'border-[#1F1B2E]/30 bg-white/35 hover:bg-white/55',
                      ].join(' ')}
                    >
                      <PlayerAvatar avatarId={av.id} player="p2" size={34} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 pt-3">
          <div className="flex items-center justify-between gap-2 rounded-2xl border-2 border-[#1F1B2E] bg-white px-3 py-2">
            <span className="font-display text-xs font-bold text-[#4A4358] uppercase">
              Kesulitan
            </span>
            <div className="flex gap-1.5">
              {(
                [
                  { value: 'normal', label: 'Normal' },
                  { value: 'hard', label: 'Sulit' },
                ] as const
              ).map((opt) => {
                const active = difficulty === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onSelectDifficulty?.(opt.value)}
                    aria-pressed={active}
                    className={[
                      'font-display min-h-[36px] cursor-pointer rounded-xl border-2 border-[#1F1B2E] px-3 text-xs font-bold transition-all',
                      active
                        ? opt.value === 'hard'
                          ? 'bg-[#C0362C] text-white shadow-[0_2px_0_#1F1B2E]'
                          : 'bg-[#FFE082] text-[#1F1B2E] shadow-[0_2px_0_#1F1B2E]'
                        : 'bg-[#FFF6E5] text-[#4A4358] hover:bg-[#FFECC8]',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-2xl border-2 border-[#1F1B2E] bg-white px-3 py-2">
            <span className="font-display text-xs font-bold text-[#4A4358] uppercase">
              Timer
            </span>
            <div className="flex gap-1.5">
              {(
                [
                  { value: 10, label: '10 dtk' },
                  { value: 15, label: '15 dtk' },
                  { value: 0, label: 'Santai' },
                ] as const
              ).map((opt) => {
                const active = timerSeconds === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onSelectTimer?.(opt.value)}
                    aria-pressed={active}
                    className={[
                      'font-display min-h-[36px] cursor-pointer rounded-xl border-2 border-[#1F1B2E] px-2.5 text-xs font-bold transition-all',
                      active
                        ? 'bg-[#FFE082] text-[#1F1B2E] shadow-[0_2px_0_#1F1B2E]'
                        : 'bg-[#FFF6E5] text-[#4A4358] hover:bg-[#FFECC8]',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <PrimaryButton variant="ink" disabled={!canContinue} onClick={onNext}>
            Lanjut
          </PrimaryButton>
        </div>
      </div>
    </PhoneFrame>
  );
}

/**
 * 3. SERAHKAN HP (Layar penuh warna pemain, soal tidak boleh terlihat)
 */
export function PassPhoneScreen({
  mode = 'genz-vs-milenial',
  player,
  playerName,
  avatarId,
  questionNumber,
  isTiebreaker = false,
  onReady,
  onRequestExit,
  showExitDialog = false,
  onCancelExit,
  onConfirmExit,
}: {
  mode?: GameMode;
  player: PlayerId;
  playerName: string;
  avatarId: string;
  questionNumber: number;
  isTiebreaker?: boolean;
  onReady?: () => void;
  onRequestExit?: () => void;
  showExitDialog?: boolean;
  onCancelExit?: () => void;
  onConfirmExit?: () => void;
}) {
  const isP1 = player === 'p1';
  const bgClass = isP1 ? 'bg-[#6C3BD1] text-white' : 'bg-[#F28C28] text-[#1F1B2E]';
  const isYouthMode = mode === 'anak-muda-versus';
  const sublabel = isYouthMode
    ? `${isP1 ? 'Pemain 1' : 'Pemain 2'} menebak slang kekinian`
    : isP1
      ? 'Anak menebak slang 90-an'
      : 'Orang Tua menebak slang Gen Z';
  const tieRound = Math.floor((questionNumber - 11) / 2) + 1;

  return (
    <PhoneFrame bgClass={bgClass}>
      <div className="flex flex-1 flex-col justify-between p-6 text-center">
        <div className="flex items-center justify-between pt-2">
          <div className="w-12" aria-hidden="true" />
          <span
            className={[
              'font-display rounded-full border-2 border-[#1F1B2E] px-4 py-1.5 text-sm font-bold',
              isTiebreaker
                ? 'bg-[#C0362C] text-white'
                : isP1
                  ? 'bg-white text-[#1F1B2E]'
                  : 'bg-[#1F1B2E] text-white',
            ].join(' ')}
          >
            {isTiebreaker
              ? `Babak Penentu #${tieRound} • Skor Seri!`
              : `Serahkan HP • Soal ${questionNumber}/10`}
          </span>
          <button
            type="button"
            onClick={onRequestExit}
            aria-label="Keluar dari permainan"
            className="flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-2xl border-2 border-[#1F1B2E] bg-white text-[#1F1B2E] shadow-[0_2px_0_#1F1B2E] active:translate-y-[2px] active:shadow-none"
          >
            <CrossIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col items-center">
          <div className="rounded-full border-4 border-[#1F1B2E] bg-[#FFF6E5] p-2 shadow-[0_6px_0_#1F1B2E]">
            <PlayerAvatar avatarId={avatarId} player={player} size={104} />
          </div>
          <p className="mt-6 text-[16px] font-extrabold uppercase tracking-wider opacity-90">
            {sublabel}
          </p>
          <h2 className="font-display mt-2 text-[36px] leading-tight font-bold">
            Giliran {playerName}!
          </h2>
          <p className="mt-3 max-w-[260px] text-[16px] font-bold opacity-90">
            Pastikan pemain lain nggak ngintip layar ya.
          </p>
        </div>

        <div className="pb-2">
          <PrimaryButton
            variant={isP1 ? 'cream' : 'ink'}
            className="min-h-[60px] text-[22px]"
            onClick={onReady}
          >
            Siap
          </PrimaryButton>
        </div>
      </div>
      {showExitDialog && onCancelExit && onConfirmExit && (
        <ExitConfirmDialog onCancel={onCancelExit} onConfirm={onConfirmExit} />
      )}
    </PhoneFrame>
  );
}

/**
 * 4. SOAL
 */
export function QuestionScreen({
  mode = 'genz-vs-milenial',
  question,
  questionIndex,
  totalQuestions = 10,
  isTiebreaker = false,
  p1Name,
  p2Name,
  p1Avatar,
  p2Avatar,
  p1Score,
  p2Score,
  p1Streak = 0,
  p2Streak = 0,
  secondsLeft,
  timerSeconds = 10,
  selectedOption,
  eliminatedOptions = [],
  lifelineLeft = 0,
  onUseLifeline,
  onSelectOption,
  onRequestExit,
  showExitDialog = false,
  onCancelExit,
  onConfirmExit,
}: {
  mode?: GameMode;
  question: SlangQuestion;
  questionIndex: number;
  totalQuestions?: number;
  isTiebreaker?: boolean;
  p1Name: string;
  p2Name: string;
  p1Avatar: string;
  p2Avatar: string;
  p1Score: number;
  p2Score: number;
  p1Streak?: number;
  p2Streak?: number;
  secondsLeft: number;
  timerSeconds?: TimerOption;
  selectedOption: number | null;
  eliminatedOptions?: number[];
  lifelineLeft?: number;
  onUseLifeline?: () => void;
  onSelectOption?: (idx: number) => void;
  onRequestExit?: () => void;
  showExitDialog?: boolean;
  onCancelExit?: () => void;
  onConfirmExit?: () => void;
}) {
  const letters = ['A', 'B', 'C', 'D'];
  const isP1 = question.targetPlayer === 'p1';

  return (
    <PhoneFrame bgClass="bg-[#FFF6E5]">
      <div className="flex flex-1 flex-col justify-between p-6">
        {/* Top bar: Indikator soal + tombol keluar kecil (min 48x48 touch target) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <QuestionIndicator
              currentIndex={questionIndex}
              total={totalQuestions}
              isTiebreaker={isTiebreaker}
            />
            <button
              type="button"
              onClick={onRequestExit}
              aria-label="Keluar dari permainan"
              className="flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-2xl border-2 border-[#1F1B2E] bg-white text-[#1F1B2E] shadow-[0_2px_0_#1F1B2E] active:translate-y-[2px] active:shadow-none"
            >
              <CrossIcon className="h-5 w-5" />
            </button>
          </div>

          <ScoreBoard
            p1Name={p1Name}
            p2Name={p2Name}
            p1Avatar={p1Avatar}
            p2Avatar={p2Avatar}
            p1Score={p1Score}
            p2Score={p2Score}
            p1Streak={p1Streak}
            p2Streak={p2Streak}
            activePlayer={question.targetPlayer}
            mode={mode}
          />
        </div>

        {/* Center: Timer + Bantuan 50:50 + Kata Slang Besar */}
        <div className="my-2 flex flex-col items-center">
          <div className="flex w-full items-center justify-center gap-3">
            {timerSeconds === 0 ? (
              <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1F1B2E] bg-[#FFE082] px-3.5 py-1.5 text-xs font-extrabold text-[#1F1B2E]">
                <span>Mode Santai • Tanpa Timer</span>
              </div>
            ) : (
              <CircularTimer secondsLeft={secondsLeft} totalSeconds={timerSeconds} />
            )}

            {onUseLifeline && (
              <button
                type="button"
                onClick={onUseLifeline}
                disabled={lifelineLeft <= 0 || eliminatedOptions.length > 0 || selectedOption !== null}
                aria-label={`Gunakan bantuan 50:50, tersisa ${lifelineLeft}`}
                className={[
                  'font-display inline-flex min-h-[48px] items-center gap-1.5 rounded-full border-2 px-3.5 text-xs font-bold transition-all',
                  lifelineLeft > 0 && eliminatedOptions.length === 0 && selectedOption === null
                    ? 'cursor-pointer border-[#1F1B2E] bg-[#FFE082] text-[#1F1B2E] shadow-[0_3px_0_#1F1B2E] hover:brightness-105 active:translate-y-[2px] active:shadow-none'
                    : 'cursor-not-allowed border-[#C9C0AE] bg-[#EFE8D8] text-[#6B6378]',
                ].join(' ')}
              >
                <span>50:50</span>
                <span className="rounded-full bg-[#1F1B2E] px-1.5 py-0.5 text-[10px] text-white">
                  {lifelineLeft}×
                </span>
              </button>
            )}
          </div>
          <GameCard className="animate-card-flip mt-3 w-full bg-white text-center">
            <span
              className={[
                'inline-block rounded-full border border-[#1F1B2E] px-3 py-0.5 text-xs font-extrabold',
                isP1 ? 'bg-[#EFE8FF] text-[#6C3BD1]' : 'bg-[#FFF0DC] text-[#1F1B2E]',
              ].join(' ')}
            >
              {question.eraLabel}
            </span>
            <h2 className="font-display mt-2 text-[40px] leading-tight font-bold tracking-tight text-[#1F1B2E]">
              &ldquo;{question.word}&rdquo;
            </h2>
            <p className="mt-1 text-sm font-bold text-[#6B6378]">Apa arti kata ini?</p>
          </GameCard>
        </div>

        {/* Bottom: 4 Tombol Jawaban Bertumpuk */}
        <div className="flex flex-col gap-2.5">
          {question.options.map((opt, idx) => {
            const isEliminated = eliminatedOptions.includes(idx);
            let state: ButtonState = 'normal';
            if (isEliminated) {
              state = 'nonaktif';
            } else if (selectedOption !== null) {
              state = idx === selectedOption ? 'dipilih' : 'nonaktif';
            }
            return (
              <AnswerButton
                key={idx}
                letter={letters[idx]}
                label={opt}
                state={state}
                onClick={() => onSelectOption?.(idx)}
              />
            );
          })}
        </div>
      </div>

      {showExitDialog && onCancelExit && onConfirmExit && (
        <ExitConfirmDialog onCancel={onCancelExit} onConfirm={onConfirmExit} />
      )}
    </PhoneFrame>
  );
}

/**
 * 5. HASIL JAWABAN (Benar / Salah / Waktu Habis)
 */
export type AnswerOutcome = 'correct' | 'wrong' | 'timeout';

export function ResultScreen({
  mode = 'genz-vs-milenial',
  question,
  outcome,
  p1Name,
  p2Name,
  p1Avatar,
  p2Avatar,
  p1Score,
  p2Score,
  p1Streak = 0,
  p2Streak = 0,
  pointsEarned = 100,
  speedBonus = 0,
  streakBonus = 0,
  isLastQuestion,
  nextLabel,
  onNext,
  onRequestExit,
  showExitDialog = false,
  onCancelExit,
  onConfirmExit,
}: {
  mode?: GameMode;
  question: SlangQuestion;
  outcome: AnswerOutcome;
  p1Name: string;
  p2Name: string;
  p1Avatar: string;
  p2Avatar: string;
  p1Score: number;
  p2Score: number;
  p1Streak?: number;
  p2Streak?: number;
  pointsEarned?: number;
  speedBonus?: number;
  streakBonus?: number;
  isLastQuestion: boolean;
  nextLabel?: string;
  onNext?: () => void;
  onRequestExit?: () => void;
  showExitDialog?: boolean;
  onCancelExit?: () => void;
  onConfirmExit?: () => void;
}) {
  const bonusParts: string[] = [];
  if (speedBonus > 0) bonusParts.push(`+${speedBonus} Cepat`);
  if (streakBonus > 0) bonusParts.push(`+${streakBonus} Combo`);
  const correctSubtitle =
    bonusParts.length > 0
      ? `+${pointsEarned} poin (${bonusParts.join(' • ')})`
      : `Tebakanmu pas banget, +${pointsEarned} poin!`;

  const statusConfig: Record<
    AnswerOutcome,
    { title: string; subtitle: string; bg: string; icon: React.ReactNode }
  > = {
    correct: {
      title: 'Mantap!',
      subtitle: correctSubtitle,
      bg: 'bg-[#1E7F4F] text-white',
      icon: <CheckIcon className="h-7 w-7 text-white" />,
    },
    wrong: {
      title: 'Hampir!',
      subtitle: 'Nggak apa-apa, yuk kenalan sama artinya.',
      bg: 'bg-[#C0362C] text-white',
      icon: <CrossIcon className="h-7 w-7 text-white" />,
    },
    timeout: {
      title: 'Yah, waktunya habis',
      subtitle: 'Kecepetan 10 detiknya nih, santai aja!',
      bg: 'bg-[#C0362C] text-white',
      icon: <ClockAlertIcon className="h-7 w-7 text-white" />,
    },
  };

  const status = statusConfig[outcome];

  return (
    <PhoneFrame bgClass="bg-[#FFF6E5]">
      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="space-y-3">
          {/* Status Banner with Icon + Text */}
          <div className="flex items-center gap-2">
            <div
              className={[
                'animate-card-flip flex flex-1 items-center gap-3 rounded-[20px] border-2 border-[#1F1B2E] px-3.5 py-2.5 shadow-[0_4px_0_#1F1B2E]',
                status.bg,
              ].join(' ')}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/20">
                {status.icon}
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-xl leading-tight font-bold">{status.title}</h2>
                <p className="text-xs font-bold opacity-95">{status.subtitle}</p>
              </div>
            </div>
            {onRequestExit && (
              <button
                type="button"
                onClick={onRequestExit}
                aria-label="Keluar dari permainan"
                className="flex min-h-[48px] min-w-[48px] shrink-0 cursor-pointer items-center justify-center rounded-2xl border-2 border-[#1F1B2E] bg-white text-[#1F1B2E] shadow-[0_3px_0_#1F1B2E] active:translate-y-[2px] active:shadow-none"
              >
                <CrossIcon className="h-5 w-5" />
              </button>
            )}
          </div>

          <ScoreBoard
            p1Name={p1Name}
            p2Name={p2Name}
            p1Avatar={p1Avatar}
            p2Avatar={p2Avatar}
            p1Score={p1Score}
            p2Score={p2Score}
            p1Streak={p1Streak}
            p2Streak={p2Streak}
            activePlayer={question.targetPlayer}
            popPlayer={outcome === 'correct' ? question.targetPlayer : null}
            mode={mode}
          />

          {/* Arti Kata & Contoh Kalimat */}
          <GameCard className="space-y-2.5 bg-white">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display text-2xl font-bold text-[#6C3BD1]">
                {question.word}
              </span>
              <span className="text-xs font-extrabold text-[#6B6378]">{question.eraLabel}</span>
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#6B6378]">
                Arti Kata
              </div>
              <p className="mt-0.5 text-[16px] leading-snug font-bold text-[#1F1B2E]">
                {question.meaning}
              </p>
            </div>
            <div className="rounded-xl bg-[#FFF6E5] p-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#6B6378]">
                Contoh Kalimat
              </div>
              <p className="mt-0.5 text-[15px] leading-snug font-bold italic text-[#1F1B2E]">
                {question.example}
              </p>
            </div>
          </GameCard>

          {/* Kartu Cerita di Balik Kata */}
          <div className="rounded-[20px] border-2 border-[#1F1B2E] bg-[#FFECC8] p-4 shadow-[0_3px_0_#1F1B2E]">
            <div className="flex items-center gap-2">
              <CassetteIcon className="h-5 w-5 text-[#1F1B2E]" />
              <h3 className="font-display text-base font-bold text-[#1F1B2E]">
                Cerita di Balik Kata
              </h3>
            </div>
            <p className="mt-1.5 text-[15px] leading-snug font-semibold text-[#1F1B2E]">
              {question.story}
            </p>
          </div>
        </div>

        <div className="pt-3">
          <PrimaryButton variant="p1" onClick={onNext}>
            {nextLabel ?? (isLastQuestion ? 'Lihat Pemenang' : 'Lanjut')}
          </PrimaryButton>
        </div>
      </div>
      {showExitDialog && onCancelExit && onConfirmExit && (
        <ExitConfirmDialog onCancel={onCancelExit} onConfirm={onConfirmExit} />
      )}
    </PhoneFrame>
  );
}

/**
 * 6. PEMENANG (Mendukung Menang & Variasi Seri)
 */
export function WinnerScreen({
  mode = 'genz-vs-milenial',
  difficulty = 'normal',
  p1Name,
  p2Name,
  p1Avatar,
  p2Avatar,
  p1Score,
  p2Score,
  highScore = 0,
  wonByTiebreaker = false,
  onPlayAgain,
  onHome,
}: {
  mode?: GameMode;
  difficulty?: DifficultyLevel;
  p1Name: string;
  p2Name: string;
  p1Avatar: string;
  p2Avatar: string;
  p1Score: number;
  p2Score: number;
  highScore?: number;
  wonByTiebreaker?: boolean;
  onPlayAgain?: () => void;
  onHome?: () => void;
}) {
  const [shareStatus, setShareStatus] = useState<'idle' | 'sharing' | 'shared' | 'downloaded'>('idle');
  const isTie = p1Score === p2Score;
  const winner: PlayerId | null = isTie ? null : p1Score > p2Score ? 'p1' : 'p2';
  const winnerName = winner === 'p1' ? p1Name : p2Name;
  const isYouthMode = mode === 'anak-muda-versus';
  const p1Role = isYouthMode ? 'Pemain 1' : 'Anak (P1)';
  const p2Role = isYouthMode ? 'Pemain 2' : 'Orang Tua (P2)';

  const handleShare = async () => {
    if (shareStatus === 'sharing') return;
    setShareStatus('sharing');
    const result = await shareScorePhoto({
      mode,
      difficulty,
      p1Name,
      p2Name,
      p1Score,
      p2Score,
      highScore,
      wonByTiebreaker,
    });
    if (result === 'shared' || result === 'downloaded') {
      setShareStatus(result);
      window.setTimeout(() => setShareStatus('idle'), 2400);
    } else {
      setShareStatus('idle');
    }
  };

  return (
    <PhoneFrame bgClass="bg-[#FFF6E5]">
      <ConfettiBurst />
      <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
        <div className="pt-4 text-center">
          <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-[24px] border-2 border-[#1F1B2E] bg-[#FFE082] shadow-[0_4px_0_#1F1B2E]">
            {isTie ? (
              <TieHandshakeIcon className="h-12 w-12" />
            ) : (
              <TrophyIcon className="h-12 w-12" />
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="font-display inline-block rounded-full border-2 border-[#1F1B2E] bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#1F1B2E]">
              {isTie ? 'Skor Sama Kuat!' : 'Pemenang Hari Ini'}
            </span>
            {wonByTiebreaker && (
              <span className="font-display inline-block rounded-full border-2 border-[#1F1B2E] bg-[#C0362C] px-3 py-1 text-xs font-bold text-white">
                Menang Babak Penentu!
              </span>
            )}
            {highScore > 0 && (
              <span className="font-display inline-block rounded-full border-2 border-[#1F1B2E] bg-[#FFE082] px-3 py-1 text-xs font-bold text-[#1F1B2E]">
                Rekor: {highScore}
              </span>
            )}
          </div>

          <h2 className="font-display mt-3 text-[32px] leading-tight font-bold text-[#1F1B2E]">
            {isYouthMode
              ? 'Raja/Ratu Slang!'
              : isTie
                ? 'Seri! Kompak Banget!'
                : `Selamat, ${winnerName}!`}
          </h2>
          <p className="mt-1.5 text-[16px] font-semibold text-[#4A4358]">
            {isYouthMode
              ? isTie
                ? 'Skor imbang! Kalian berdua sama-sama paling update soal slang kekinian.'
                : `Selamat, ${winnerName}! Kamu paling update soal slang kekinian.`
              : isTie
                ? 'Anak dan Orang Tua sama-sama jago baca kamus dua zaman!'
                : 'Beda zaman tetap nyambung. Yuk ngobrolin kata favorit tadi!'}
          </p>
        </div>

        {/* Skor Keduanya */}
        <div className="space-y-3">
          <div
            className={[
              'flex items-center gap-3 rounded-[20px] border-2 border-[#1F1B2E] p-4 shadow-[0_4px_0_#1F1B2E]',
              winner === 'p1' ? 'bg-[#6C3BD1] text-white' : 'bg-white text-[#1F1B2E]',
            ].join(' ')}
          >
            <PlayerAvatar avatarId={p1Avatar} player="p1" size={48} />
            <div className="flex-1">
              <div className="font-display text-lg font-bold">{p1Name}</div>
              <div className="text-xs font-bold opacity-85">{p1Role}</div>
            </div>
            <div className="font-display text-3xl font-bold">{p1Score}</div>
          </div>

          <div
            className={[
              'flex items-center gap-3 rounded-[20px] border-2 border-[#1F1B2E] p-4 shadow-[0_4px_0_#1F1B2E]',
              winner === 'p2' ? 'bg-[#F28C28] text-[#1F1B2E]' : 'bg-white text-[#1F1B2E]',
            ].join(' ')}
          >
            <PlayerAvatar avatarId={p2Avatar} player="p2" size={48} />
            <div className="flex-1">
              <div className="font-display text-lg font-bold">{p2Name}</div>
              <div className="text-xs font-bold opacity-85">{p2Role}</div>
            </div>
            <div className="font-display text-3xl font-bold">{p2Score}</div>
          </div>
        </div>

        <div className="space-y-3 pb-2">
          <PrimaryButton variant="p1" onClick={onPlayAgain}>
            Main Lagi
          </PrimaryButton>
          <div className="grid grid-cols-2 gap-2.5">
            <PrimaryButton variant="p2" className="px-3 text-[15px]" onClick={handleShare}>
              {shareStatus === 'sharing'
                ? 'Menyiapkan...'
                : shareStatus === 'shared'
                  ? 'Foto Dibagikan!'
                  : shareStatus === 'downloaded'
                    ? 'Foto Diunduh!'
                    : 'Bagikan Foto'}
            </PrimaryButton>
            <PrimaryButton variant="cream" className="px-3 text-[15px]" onClick={onHome}>
              Ke Menu
            </PrimaryButton>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
