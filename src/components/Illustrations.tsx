import React from 'react';

/**
 * Retro 90s Cassette + Sticker Logo for "Kamus Dua Generasi"
 */
export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex flex-col items-center">
      <div className="relative inline-flex items-center gap-2 rounded-full border-2 border-[#1F1B2E] bg-[#FFE082] px-4 py-1.5 shadow-[0_3px_0_#1F1B2E]">
        <CassetteIcon className="h-5 w-5 text-[#1F1B2E]" />
        <span className="font-display text-xs font-bold tracking-wider text-[#1F1B2E] uppercase">
          Edisi Keluarga 90s × Gen Z
        </span>
      </div>
      {!compact && (
        <h1 className="font-display mt-3 text-center text-[32px] leading-[1.1] font-bold tracking-tight text-[#1F1B2E]">
          Kamus Dua
          <span className="block text-[#6C3BD1]">Generasi</span>
        </h1>
      )}
    </div>
  );
}

export function CassetteIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 24" fill="none" className={className} aria-hidden="true">
      <rect x="1.5" y="1.5" width="29" height="21" rx="4" fill="#FFF6E5" stroke="currentColor" strokeWidth="2.2" />
      <rect x="5" y="5" width="22" height="10" rx="2" fill="#F28C28" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="11" cy="10" r="2.2" fill="#FFF6E5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="21" cy="10" r="2.2" fill="#FFF6E5" stroke="currentColor" strokeWidth="1.6" />
      <line x1="13.5" y1="10" x2="18.5" y2="10" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 22.5L10 18H22L24 22.5" fill="#6C3BD1" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Flat, warm, uncluttered hero illustration of Anak (P1, ungu) & Orang Tua (P2, oranye)
 * sharing a retro cassette & speech bubbles.
 */
export function HomeHeroIllustration() {
  return (
    <svg
      viewBox="0 0 320 196"
      fill="none"
      className="h-auto w-full max-w-[300px]"
      role="img"
      aria-label="Ilustrasi anak dan orang tua bermain tebak slang bersama"
    >
      {/* Warm retro backdrop card */}
      <rect x="16" y="18" width="288" height="162" rx="24" fill="#FFECC8" stroke="#1F1B2E" strokeWidth="2.5" />
      {/* Subtle retro sticker stars */}
      <path
        d="M44 44L47 50L53 51L48 55L49 61L44 58L39 61L40 55L35 51L41 50L44 44Z"
        fill="#F28C28"
        stroke="#1F1B2E"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M276 42L278.5 47L284 48L280 51.5L281 57L276 54L271 57L272 51.5L268 48L273.5 47L276 42Z"
        fill="#6C3BD1"
        stroke="#1F1B2E"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Speech bubble P1 */}
      <rect x="46" y="28" width="84" height="30" rx="12" fill="#6C3BD1" stroke="#1F1B2E" strokeWidth="2" />
      <path d="M74 58L80 66L86 58" fill="#6C3BD1" stroke="#1F1B2E" strokeWidth="2" strokeLinejoin="round" />
      <text x="88" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Fredoka, sans-serif">
        Garing?
      </text>

      {/* Speech bubble P2 */}
      <rect x="190" y="28" width="84" height="30" rx="12" fill="#F28C28" stroke="#1F1B2E" strokeWidth="2" />
      <path d="M234 58L240 66L246 58" fill="#F28C28" stroke="#1F1B2E" strokeWidth="2" strokeLinejoin="round" />
      <text x="232" y="48" textAnchor="middle" fill="#1F1B2E" fontSize="13" fontWeight="700" fontFamily="Fredoka, sans-serif">
        No Cap!
      </text>

      {/* Anak (P1 - Left, Purple Hoodie & Cap) */}
      <g transform="translate(56, 72)">
        {/* Body */}
        <path d="M12 108C12 86 26 76 46 76C66 76 80 86 80 108H12Z" fill="#6C3BD1" stroke="#1F1B2E" strokeWidth="2.5" />
        {/* Head */}
        <circle cx="46" cy="48" r="24" fill="#FFD3B0" stroke="#1F1B2E" strokeWidth="2.5" />
        {/* Cap */}
        <path d="M22 44C22 29 33 20 47 20C60 20 70 29 70 44H22Z" fill="#6C3BD1" stroke="#1F1B2E" strokeWidth="2.5" />
        <rect x="54" y="38" width="22" height="7" rx="3.5" fill="#FFE082" stroke="#1F1B2E" strokeWidth="2" />
        {/* Eyes & Smile */}
        <circle cx="38" cy="49" r="2.5" fill="#1F1B2E" />
        <circle cx="54" cy="49" r="2.5" fill="#1F1B2E" />
        <path d="M39 58C42 62 50 62 53 58" stroke="#1F1B2E" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Orang Tua (P2 - Right, Orange Sweater & Round Glasses) */}
      <g transform="translate(174, 68)">
        {/* Body */}
        <path d="M10 112C10 88 26 78 46 78C66 78 82 88 82 112H10Z" fill="#F28C28" stroke="#1F1B2E" strokeWidth="2.5" />
        {/* Hair */}
        <circle cx="46" cy="44" r="26" fill="#4A3B5C" stroke="#1F1B2E" strokeWidth="2.5" />
        {/* Head */}
        <circle cx="46" cy="50" r="23" fill="#FFD3B0" stroke="#1F1B2E" strokeWidth="2.5" />
        {/* Hair bangs */}
        <path d="M24 44C28 32 40 28 54 31C62 33 67 38 68 44C60 40 52 39 44 41C35 43 29 44 24 44Z" fill="#4A3B5C" stroke="#1F1B2E" strokeWidth="2" />
        {/* Round Glasses */}
        <circle cx="37" cy="51" r="6.5" fill="#FFF6E5" fillOpacity="0.65" stroke="#1F1B2E" strokeWidth="2.2" />
        <circle cx="55" cy="51" r="6.5" fill="#FFF6E5" fillOpacity="0.65" stroke="#1F1B2E" strokeWidth="2.2" />
        <line x1="43.5" y1="51" x2="48.5" y2="51" stroke="#1F1B2E" strokeWidth="2.2" />
        <circle cx="37" cy="51" r="2" fill="#1F1B2E" />
        <circle cx="55" cy="51" r="2" fill="#1F1B2E" />
        {/* Smile */}
        <path d="M40 61C43 65 49 65 52 61" stroke="#1F1B2E" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Shared Cassette Badge in the Center */}
      <g transform="translate(136, 134)">
        <rect x="0" y="0" width="48" height="32" rx="7" fill="#FFF6E5" stroke="#1F1B2E" strokeWidth="2.5" />
        <rect x="6" y="6" width="36" height="14" rx="3" fill="#FFE082" stroke="#1F1B2E" strokeWidth="1.8" />
        <circle cx="15" cy="13" r="3.2" fill="#FFF6E5" stroke="#1F1B2E" strokeWidth="1.8" />
        <circle cx="33" cy="13" r="3.2" fill="#FFF6E5" stroke="#1F1B2E" strokeWidth="1.8" />
        <line x1="18.5" y1="13" x2="29.5" y2="13" stroke="#1F1B2E" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

/**
 * Built-in flat sticker avatars for Anak (P1) & Orang Tua (P2)
 */
export function PlayerAvatar({
  avatarId,
  player,
  size = 48,
}: {
  avatarId: string;
  player: 'p1' | 'p2';
  size?: number;
}) {
  const bg = player === 'p1' ? '#6C3BD1' : '#F28C28';
  const accent = player === 'p1' ? '#FFE082' : '#FFF6E5';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className="shrink-0"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22" fill={bg} stroke="#1F1B2E" strokeWidth="2.5" />
      {avatarId === 'cap' && (
        <>
          <circle cx="24" cy="26" r="11" fill="#FFD3B0" stroke="#1F1B2E" strokeWidth="2" />
          <path d="M13 24C13 17 18 13 24 13C30 13 35 17 35 24H13Z" fill={accent} stroke="#1F1B2E" strokeWidth="2" />
          <rect x="27" y="21" width="11" height="4" rx="2" fill="#FFFFFF" stroke="#1F1B2E" strokeWidth="1.8" />
          <circle cx="20" cy="27" r="1.5" fill="#1F1B2E" />
          <circle cx="28" cy="27" r="1.5" fill="#1F1B2E" />
          <path d="M21 31C22.5 33 25.5 33 27 31" stroke="#1F1B2E" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {avatarId === 'headphones' && (
        <>
          <path d="M12 25C12 16.5 17.5 11 24 11C30.5 11 36 16.5 36 25" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="24" cy="26" r="10.5" fill="#FFD3B0" stroke="#1F1B2E" strokeWidth="2" />
          <rect x="10" y="22" width="5" height="9" rx="2.5" fill={accent} stroke="#1F1B2E" strokeWidth="1.8" />
          <rect x="33" y="22" width="5" height="9" rx="2.5" fill={accent} stroke="#1F1B2E" strokeWidth="1.8" />
          <circle cx="20.5" cy="25.5" r="1.5" fill="#1F1B2E" />
          <circle cx="27.5" cy="25.5" r="1.5" fill="#1F1B2E" />
          <path d="M21 30C22.5 32 25.5 32 27 30" stroke="#1F1B2E" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {avatarId === 'star' && (
        <path
          d="M24 11L27.8 19.2L36.8 20.3L30.2 26.5L31.9 35.4L24 31L16.1 35.4L17.8 26.5L11.2 20.3L20.2 19.2L24 11Z"
          fill={accent}
          stroke="#1F1B2E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      {avatarId === 'glasses' && (
        <>
          <circle cx="24" cy="25" r="11" fill="#FFD3B0" stroke="#1F1B2E" strokeWidth="2" />
          <circle cx="19.5" cy="24.5" r="4" fill={accent} stroke="#1F1B2E" strokeWidth="1.8" />
          <circle cx="28.5" cy="24.5" r="4" fill={accent} stroke="#1F1B2E" strokeWidth="1.8" />
          <line x1="23.5" y1="24.5" x2="24.5" y2="24.5" stroke="#1F1B2E" strokeWidth="1.8" />
          <circle cx="19.5" cy="24.5" r="1.2" fill="#1F1B2E" />
          <circle cx="28.5" cy="24.5" r="1.2" fill="#1F1B2E" />
          <path d="M20.5 31C22.5 33 25.5 33 27.5 31" stroke="#1F1B2E" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {avatarId === 'coffee' && (
        <>
          <path d="M16 20H30V30C30 33.5 27 36 23 36C19 36 16 33.5 16 30V20Z" fill={accent} stroke="#1F1B2E" strokeWidth="2" />
          <path d="M30 22H33C34.5 22 35.5 23 35.5 24.5C35.5 26 34.5 27 33 27H30" stroke="#1F1B2E" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 14C20 16 21.5 16.5 21.5 18" stroke="#1F1B2E" strokeWidth="2" strokeLinecap="round" />
          <path d="M25.5 13C25.5 15 27 15.5 27 17" stroke="#1F1B2E" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {avatarId === 'cassette' && (
        <>
          <rect x="11" y="15" width="26" height="18" rx="3.5" fill={accent} stroke="#1F1B2E" strokeWidth="2" />
          <rect x="14.5" y="18.5" width="19" height="8" rx="1.5" fill="#6C3BD1" stroke="#1F1B2E" strokeWidth="1.6" />
          <circle cx="19" cy="22.5" r="1.8" fill="#FFF6E5" />
          <circle cx="29" cy="22.5" r="1.8" fill="#FFF6E5" />
        </>
      )}
      {avatarId === 'beanie' && (
        <>
          <circle cx="24" cy="27" r="10.5" fill="#FFD3B0" stroke="#1F1B2E" strokeWidth="2" />
          <path d="M13 24C13 16 18 11 24 11C30 11 35 16 35 24H13Z" fill={accent} stroke="#1F1B2E" strokeWidth="2" />
          <rect x="12" y="21" width="24" height="5" rx="2.5" fill="#FFFFFF" stroke="#1F1B2E" strokeWidth="1.8" />
          <circle cx="20.5" cy="28" r="1.5" fill="#1F1B2E" />
          <circle cx="27.5" cy="28" r="1.5" fill="#1F1B2E" />
          <path d="M21 32C22.5 33.8 25.5 33.8 27 32" stroke="#1F1B2E" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {avatarId === 'sunglasses' && (
        <>
          <circle cx="24" cy="25" r="11" fill="#FFD3B0" stroke="#1F1B2E" strokeWidth="2" />
          <rect x="14" y="20" width="9" height="6.5" rx="2" fill="#1F1B2E" />
          <rect x="25" y="20" width="9" height="6.5" rx="2" fill="#1F1B2E" />
          <line x1="23" y1="22.5" x2="25" y2="22.5" stroke="#1F1B2E" strokeWidth="2" />
          <line x1="16" y1="22" x2="19" y2="22" stroke="#FFE082" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="27" y1="22" x2="30" y2="22" stroke="#FFE082" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M20.5 31C22.5 33 25.5 33 27.5 31" stroke="#1F1B2E" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {avatarId === 'lightning' && (
        <path
          d="M26 10L15 26H23L21 38L33 21H25L26 10Z"
          fill={accent}
          stroke="#1F1B2E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

/**
 * Ilustrasi Kartu Mode 1: Gen Z vs Milenial (Anak topi terbalik vs Orang Tua kacamata bulat + lencana VS kuning)
 */
export function ModeGenZMilenialIllustration() {
  return (
    <div className="relative flex items-center justify-center">
      <PlayerAvatar avatarId="cap" player="p1" size={44} />
      <span className="font-display z-10 -mx-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1F1B2E] bg-[#FFE082] text-xs font-bold text-[#1F1B2E] shadow-[0_2px_0_#1F1B2E]">
        VS
      </span>
      <PlayerAvatar avatarId="glasses" player="p2" size={44} />
    </div>
  );
}

/**
 * Ilustrasi Kartu Mode 2: Anak Muda Versus (2 avatar anak muda berhadapan + efek petir/percikan + lencana VS)
 */
export function ModeAnakMudaIllustration() {
  return (
    <div className="relative flex items-center justify-center">
      <BoltIcon className="mr-0.5 h-4 w-4 text-[#6C3BD1]" />
      <PlayerAvatar avatarId="headphones" player="p1" size={44} />
      <span className="font-display z-10 -mx-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1F1B2E] bg-white text-xs font-bold text-[#1F1B2E] shadow-[0_2px_0_#1F1B2E]">
        VS
      </span>
      <PlayerAvatar avatarId="sunglasses" player="p2" size={44} />
      <BoltIcon className="ml-0.5 h-4 w-4 text-[#1F1B2E]" />
    </div>
  );
}

export function BoltIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M13.5 2L5 14H12L10.5 22L19 10H12L13.5 2Z"
        fill="currentColor"
        stroke="#1F1B2E"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SoundOnIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M11 5L6.5 9H3.5V15H6.5L11 19V5Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M18.5 6C21 8.8 21 15.2 18.5 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function SoundOffIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M11 5L6.5 9H3.5V15H6.5L11 19V5Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M16 9.5L21 14.5M21 9.5L16 14.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function QuestionMarkIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M9.5 9.2C9.5 7.8 10.6 7 12 7C13.4 7 14.5 7.9 14.5 9.1C14.5 10.4 13.4 11 12.4 11.7C12 12 12 12.5 12 13.2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="16.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function BookIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.5 5.5C4.5 4.4 5.4 3.5 6.5 3.5H19.5V18.5H6.5C5.4 18.5 4.5 19.4 4.5 20.5V5.5Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M4.5 18.5C4.5 17.4 5.4 16.5 6.5 16.5H19.5" stroke="currentColor" strokeWidth="2.2" />
      <line x1="9" y1="8" x2="15.5" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="9" y1="11.5" x2="14" y2="11.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CheckIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.16" />
      <path d="M7.5 12.5L10.5 15.5L16.5 9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CrossIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.16" />
      <path d="M9 9L15 15M15 9L9 15" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function ClockAlertIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2.2" />
      <path d="M12 7.5V12.5L15.2 14.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TrophyIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M14 10H34V21C34 26.5 29.5 31 24 31C18.5 31 14 26.5 14 21V10Z" fill="#FFE082" stroke="#1F1B2E" strokeWidth="2.5" />
      <path d="M14 13H9C9 19 11.5 22 14 22" stroke="#1F1B2E" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M34 13H39C39 19 36.5 22 34 22" stroke="#1F1B2E" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 31V37" stroke="#1F1B2E" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="16" y="37" width="16" height="5" rx="2.5" fill="#F28C28" stroke="#1F1B2E" strokeWidth="2.2" />
    </svg>
  );
}

export function TieHandshakeIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="17" cy="24" r="11" fill="#6C3BD1" stroke="#1F1B2E" strokeWidth="2.5" />
      <circle cx="31" cy="24" r="11" fill="#F28C28" stroke="#1F1B2E" strokeWidth="2.5" />
      <path d="M21 24L24 27L28 21" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
