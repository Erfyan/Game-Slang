let audioCtx: AudioContext | null = null;
let bgmTimer: number | null = null;
let bgmStep = 0;
let bgmShouldPlay = false;
let unlockBound = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  return audioCtx;
}

function ensureResumed(ctx: AudioContext): Promise<void> {
  if (ctx.state === 'running') return Promise.resolve();
  return ctx.resume().catch(() => {});
}

/**
 * Unlocks Web Audio on user gestures (required by Android WebView & browsers)
 * and pauses/resumes BGM when the app goes to the background.
 */
export function initAudioLifecycle(isSoundEnabled: () => boolean) {
  if (typeof window === 'undefined' || unlockBound) return () => {};
  unlockBound = true;

  const handleGesture = () => {
    const ctx = getAudioContext();
    if (!ctx) return;
    ensureResumed(ctx).then(() => {
      if (isSoundEnabled() && bgmShouldPlay && bgmTimer === null) {
        startBgmLoop();
      }
    });
  };

  const handleVisibility = () => {
    if (document.hidden) {
      clearBgmTimer();
    } else if (isSoundEnabled() && bgmShouldPlay) {
      startBgmLoop();
    }
  };

  window.addEventListener('touchstart', handleGesture, { passive: true });
  window.addEventListener('pointerdown', handleGesture, { passive: true });
  window.addEventListener('click', handleGesture, { passive: true });
  window.addEventListener('keydown', handleGesture, { passive: true });
  document.addEventListener('visibilitychange', handleVisibility);

  return () => {
    unlockBound = false;
    window.removeEventListener('touchstart', handleGesture);
    window.removeEventListener('pointerdown', handleGesture);
    window.removeEventListener('click', handleGesture);
    window.removeEventListener('keydown', handleGesture);
    document.removeEventListener('visibilitychange', handleVisibility);
    clearBgmTimer();
  };
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  gainPeak = 0.14,
  delay = 0,
  endFreq?: number,
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const schedule = () => {
    if (ctx.state !== 'running') return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  };

  if (ctx.state === 'running') {
    schedule();
  } else {
    ensureResumed(ctx).then(schedule);
  }
}

// Upbeat 90s retro quiz BGM (32-step groove: catchy melody + bouncy bassline)
const BGM_MELODY = [
  523.25, 0, 659.25, 783.99, 0, 659.25, 587.33, 523.25,
  440.0, 0, 523.25, 659.25, 0, 587.33, 523.25, 440.0,
  349.23, 0, 440.0, 523.25, 0, 659.25, 587.33, 523.25,
  392.0, 0, 493.88, 587.33, 783.99, 0, 659.25, 587.33,
];

const BGM_BASS = [
  130.81, 0, 196.0, 0, 130.81, 0, 196.0, 0,
  110.0, 0, 164.81, 0, 110.0, 0, 164.81, 0,
  174.61, 0, 220.0, 0, 174.61, 0, 220.0, 0,
  196.0, 0, 246.94, 0, 196.0, 0, 146.83, 0,
];

function clearBgmTimer() {
  if (bgmTimer !== null) {
    window.clearInterval(bgmTimer);
    bgmTimer = null;
  }
}

function startBgmLoop() {
  if (typeof window === 'undefined' || bgmTimer !== null || document.hidden) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  bgmTimer = window.setInterval(() => {
    if (!bgmShouldPlay || document.hidden || ctx.state !== 'running') return;
    const idx = bgmStep % BGM_MELODY.length;
    const leadFreq = BGM_MELODY[idx];
    const bassFreq = BGM_BASS[idx];
    bgmStep += 1;

    if (leadFreq > 0) {
      playTone(leadFreq, 0.14, 'triangle', 0.06);
    }
    if (bassFreq > 0) {
      playTone(bassFreq, 0.16, 'sine', 0.065);
    }
  }, 175);
}

export function syncBgm(enabled: boolean) {
  bgmShouldPlay = enabled;
  if (!enabled) {
    clearBgmTimer();
    return;
  }
  const ctx = getAudioContext();
  if (ctx) {
    ensureResumed(ctx).then(() => {
      if (bgmShouldPlay) startBgmLoop();
    });
  }
  startBgmLoop();
}

/** Crisp retro button tap */
export function playClick(enabled: boolean) {
  if (!enabled) return;
  playTone(620, 0.06, 'triangle', 0.16, 0, 780);
}

/** Soft pop for avatar & filter selection */
export function playPop(enabled: boolean) {
  if (!enabled) return;
  playTone(540, 0.065, 'sine', 0.15, 0, 800);
}

/** Upbeat ready chime when revealing a question */
export function playTurnReady(enabled: boolean) {
  if (!enabled) return;
  playTone(440, 0.07, 'triangle', 0.14, 0);
  playTone(587.33, 0.07, 'triangle', 0.14, 0.06);
  playTone(880, 0.13, 'triangle', 0.16, 0.12);
}

/** Crisp clock-tick for each second during a question */
export function playTickNormal(enabled: boolean) {
  if (!enabled) return;
  playTone(980, 0.04, 'triangle', 0.095, 0, 620);
}

/** Urgent double-beep tick for the last 3 seconds */
export function playTickUrgent(enabled: boolean) {
  if (!enabled) return;
  playTone(1046.5, 0.055, 'square', 0.09, 0);
  playTone(1318.5, 0.065, 'square', 0.09, 0.07);
}

/** Playful arcade coin/sparkle chime for correct answers */
export function playCorrect(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.08, 'triangle', 0.16, 0); // C5
  playTone(659.25, 0.08, 'triangle', 0.16, 0.065); // E5
  playTone(783.99, 0.08, 'triangle', 0.16, 0.13); // G5
  playTone(1046.5, 0.2, 'triangle', 0.18, 0.195); // C6
}

/** Friendly cartoon-retro slide for wrong answers */
export function playWrong(enabled: boolean) {
  if (!enabled) return;
  playTone(360, 0.13, 'triangle', 0.15, 0, 250);
  playTone(250, 0.22, 'sawtooth', 0.085, 0.11, 170);
}

/** Game-show descending alert when the timer expires */
export function playTimeout(enabled: boolean) {
  if (!enabled) return;
  playTone(440, 0.09, 'square', 0.09, 0);
  playTone(392, 0.09, 'square', 0.09, 0.1);
  playTone(329.63, 0.09, 'square', 0.09, 0.2);
  playTone(261.63, 0.24, 'square', 0.1, 0.3);
}

/** Celebratory retro fanfare on the Winner screen (with tie variation) */
export function playWinner(enabled: boolean, isTie = false) {
  if (!enabled) return;
  if (isTie) {
    playTone(523.25, 0.11, 'triangle', 0.16, 0);
    playTone(659.25, 0.11, 'triangle', 0.16, 0.1);
    playTone(587.33, 0.11, 'triangle', 0.16, 0.2);
    playTone(659.25, 0.24, 'triangle', 0.18, 0.3);
    return;
  }
  playTone(523.25, 0.09, 'triangle', 0.16, 0);
  playTone(659.25, 0.09, 'triangle', 0.16, 0.08);
  playTone(783.99, 0.09, 'triangle', 0.16, 0.16);
  playTone(1046.5, 0.14, 'triangle', 0.18, 0.24);
  playTone(1318.5, 0.28, 'triangle', 0.2, 0.35);
}

function triggerVibrate(enabled: boolean, pattern: number | number[]) {
  if (!enabled || typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
    return;
  }
  try {
    navigator.vibrate(pattern);
  } catch {
    // Ignore vibration errors on unsupported devices
  }
}

export function hapticTap(enabled: boolean) {
  triggerVibrate(enabled, 14);
}

export function hapticUrgent(enabled: boolean) {
  triggerVibrate(enabled, 25);
}

export function hapticCorrect(enabled: boolean) {
  triggerVibrate(enabled, [20, 40, 35]);
}

export function hapticWrong(enabled: boolean) {
  triggerVibrate(enabled, [60, 40, 60]);
}

export function hapticWinner(enabled: boolean) {
  triggerVibrate(enabled, [40, 50, 40, 50, 90]);
}
