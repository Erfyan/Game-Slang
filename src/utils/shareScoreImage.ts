import { DifficultyLevel, GameMode } from '../data/slangData';

export interface ShareScoreParams {
  mode: GameMode;
  difficulty: DifficultyLevel;
  p1Name: string;
  p2Name: string;
  p1Score: number;
  p2Score: number;
  highScore: number;
  wonByTiebreaker: boolean;
}

export type ShareImageOutcome = 'shared' | 'downloaded' | 'cancelled' | 'failed';

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawRetroBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  shadowOffset = 8,
  lineWidth = 5,
) {
  if (shadowOffset > 0) {
    roundedRectPath(ctx, x, y + shadowOffset, w, h, r);
    ctx.fillStyle = '#1F1B2E';
    ctx.fill();
  }
  roundedRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = '#1F1B2E';
  ctx.stroke();
}

function drawPill(
  ctx: CanvasRenderingContext2D,
  cx: number,
  y: number,
  text: string,
  bg: string,
  fg: string,
  font = '700 26px Nunito, system-ui, sans-serif',
  height = 54,
  padX = 32,
) {
  ctx.font = font;
  const textWidth = ctx.measureText(text).width;
  const w = textWidth + padX * 2;
  const x = cx - w / 2;
  drawRetroBox(ctx, x, y, w, height, height / 2, bg, 5, 4);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, y + height / 2 + 1);
}

function drawConfettiDecor(ctx: CanvasRenderingContext2D) {
  const dots = [
    { x: 110, y: 120, r: 12, color: '#6C3BD1' },
    { x: 960, y: 150, r: 14, color: '#F28C28' },
    { x: 160, y: 390, r: 10, color: '#1E7F4F' },
    { x: 920, y: 360, r: 11, color: '#FFE082' },
    { x: 120, y: 1180, r: 13, color: '#F28C28' },
    { x: 950, y: 1160, r: 12, color: '#6C3BD1' },
  ];
  for (const d of dots) {
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = d.color;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#1F1B2E';
    ctx.stroke();
  }
}

function drawTrophyEmblem(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  drawRetroBox(ctx, cx - 64, cy - 64, 128, 128, 36, '#FFE082', 7, 5);
  // Cup body
  ctx.beginPath();
  ctx.moveTo(cx - 30, cy - 28);
  ctx.lineTo(cx + 30, cy - 28);
  ctx.lineTo(cx + 24, cy + 4);
  ctx.quadraticCurveTo(cx, cy + 24, cx - 24, cy + 4);
  ctx.closePath();
  ctx.fillStyle = '#F28C28';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#1F1B2E';
  ctx.stroke();

  // Stem & base
  ctx.beginPath();
  ctx.moveTo(cx, cy + 16);
  ctx.lineTo(cx, cy + 32);
  ctx.stroke();
  drawRetroBox(ctx, cx - 24, cy + 30, 48, 12, 6, '#6C3BD1', 0, 4);
}

function renderScoreCardCanvas(params: ShareScoreParams): HTMLCanvasElement {
  const { mode, difficulty, p1Name, p2Name, p1Score, p2Score, highScore, wonByTiebreaker } = params;
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  // Cream background + outer retro border
  ctx.fillStyle = '#FFF6E5';
  ctx.fillRect(0, 0, width, height);
  drawConfettiDecor(ctx);

  drawRetroBox(ctx, 44, 44, width - 88, height - 88, 44, '#FFF6E5', 10, 6);

  const cx = width / 2;
  const isYouthMode = mode === 'anak-muda-versus';
  const modeLabel = isYouthMode ? 'Anak Muda Versus' : 'Gen Z vs Milenial';
  const diffLabel = difficulty === 'hard' ? 'Mode Sulit' : 'Mode Normal';

  // Header badge
  drawPill(ctx, cx, 96, `KAMUS DUA GENERASI • ${modeLabel.toUpperCase()}`, '#FFE082', '#1F1B2E', '800 22px Nunito, system-ui, sans-serif', 50, 28);

  // Trophy
  drawTrophyEmblem(ctx, cx, 250);

  const isTie = p1Score === p2Score;
  const winner = isTie ? null : p1Score > p2Score ? 'p1' : 'p2';
  const winnerName = winner === 'p1' ? p1Name : p2Name;

  // Winner headline
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#1F1B2E';
  ctx.font = '700 58px Fredoka, system-ui, sans-serif';
  const titleText = isTie
    ? 'Seri! Kompak Banget!'
    : isYouthMode
      ? `Raja/Ratu Slang: ${winnerName}!`
      : `Pemenang: ${winnerName}!`;
  ctx.fillText(titleText, cx, 395, width - 160);

  ctx.fillStyle = '#4A4358';
  ctx.font = '700 28px Nunito, system-ui, sans-serif';
  ctx.fillText(`${diffLabel}${wonByTiebreaker ? ' • Menang Babak Penentu!' : ''}`, cx, 442);

  // Player score cards
  const cardX = 104;
  const cardW = width - 208;
  const cardH = 195;

  const cards = [
    {
      y: 495,
      name: p1Name,
      role: isYouthMode ? 'Pemain 1' : 'Anak (P1)',
      score: p1Score,
      isWinner: winner === 'p1',
      fill: winner === 'p1' ? '#6C3BD1' : '#FFFFFF',
      fg: winner === 'p1' ? '#FFFFFF' : '#1F1B2E',
      badgeBg: winner === 'p1' ? '#FFE082' : '#EFE8FF',
      badgeFg: '#1F1B2E',
    },
    {
      y: 725,
      name: p2Name,
      role: isYouthMode ? 'Pemain 2' : 'Orang Tua (P2)',
      score: p2Score,
      isWinner: winner === 'p2',
      fill: winner === 'p2' ? '#F28C28' : '#FFFFFF',
      fg: '#1F1B2E',
      badgeBg: winner === 'p2' ? '#FFF6E5' : '#FFF0DC',
      badgeFg: '#1F1B2E',
    },
  ];

  for (const c of cards) {
    drawRetroBox(ctx, cardX, c.y, cardW, cardH, 32, c.fill, 8, 5);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = c.fg;
    ctx.font = '700 44px Fredoka, system-ui, sans-serif';
    ctx.fillText(c.name, cardX + 42, c.y + 84, cardW - 300);

    ctx.font = '700 26px Nunito, system-ui, sans-serif';
    ctx.globalAlpha = 0.85;
    ctx.fillText(`${c.role}${c.isWinner ? ' • JUARA' : ''}`, cardX + 42, c.y + 132);
    ctx.globalAlpha = 1;

    // Score pill on the right
    drawRetroBox(ctx, cardX + cardW - 220, c.y + 48, 178, 98, 24, c.badgeBg, 0, 4);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = c.badgeFg;
    ctx.font = '700 54px Fredoka, system-ui, sans-serif';
    ctx.fillText(String(c.score), cardX + cardW - 131, c.y + 98);
  }

  // High score pill
  if (highScore > 0) {
    drawPill(ctx, cx, 985, `Rekor Skor Tertinggi: ${highScore}`, '#FFE082', '#1F1B2E', '800 26px Nunito, system-ui, sans-serif', 56, 36);
  }

  // Footer tagline
  drawPill(ctx, cx, 1140, '"Beda zaman, tetap nyambung"', '#FFFFFF', '#1F1B2E', '700 30px Fredoka, system-ui, sans-serif', 64, 40);

  return canvas;
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to encode score image'));
    }, 'image/png');
  });
}

/**
 * Generates a PNG score card image and shares it natively on mobile (Web Share API Level 2),
 * falling back to downloading the PNG file + copying the summary text on unsupported browsers.
 */
export async function shareScorePhoto(params: ShareScoreParams): Promise<ShareImageOutcome> {
  const { mode, p1Name, p2Name, p1Score, p2Score } = params;
  const isYouthMode = mode === 'anak-muda-versus';
  const modeLabel = isYouthMode ? 'Anak Muda Versus' : 'Gen Z vs Milenial';
  const isTie = p1Score === p2Score;
  const winnerName = p1Score > p2Score ? p1Name : p2Name;
  const summaryText = [
    `Kamus Dua Generasi (${modeLabel})`,
    `${p1Name}: ${p1Score} poin`,
    `${p2Name}: ${p2Score} poin`,
    isTie ? 'Hasil: Seri!' : `Pemenang: ${winnerName}!`,
    '"Beda zaman, tetap nyambung"',
  ].join('\n');

  try {
    const canvas = renderScoreCardCanvas(params);
    const blob = await canvasToBlob(canvas);
    const file = new File([blob], 'kamus-dua-generasi-skor.png', { type: 'image/png' });

    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        title: 'Hasil Kamus Dua Generasi',
        text: summaryText,
        files: [file],
      });
      return 'shared';
    }

    // Fallback: download PNG image + copy text summary
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'kamus-dua-generasi-skor.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(summaryText).catch(() => {});
    }

    return 'downloaded';
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return 'cancelled';
    }
    return 'failed';
  }
}
