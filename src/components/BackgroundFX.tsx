import { useEffect, useRef } from 'react';

type Layer = 0 | 1 | 2; // 0 = far/sharp/dim, 1 = mid/crisp/glow, 2 = near/bokeh/large

interface BinaryStream {
  x: number;
  y: number;
  speed: number;
  fontSize: number;
  length: number;
  chars: ('0' | '1')[];
  layer: Layer;
  alpha: number;
  hasBeam: boolean;
  changeTimer: number;
  highlightIndex: number;
}

interface DigitSpriteSet {
  zero: HTMLCanvasElement;
  one: HTMLCanvasElement;
  zeroHot: HTMLCanvasElement;
  oneHot: HTMLCanvasElement;
}

/**
 * Pre-renders a single glowing geometric tech-style "0" or "1" ONCE
 * to an offscreen canvas so each animation frame only calls ultra-fast drawImage().
 */
function makeDigitSprite(
  char: '0' | '1',
  baseSize: number,
  color: string,
  glowColor: string,
  glowBlur: number,
  softBlur: number
): HTMLCanvasElement {
  const pad = Math.ceil(glowBlur * 1.6 + softBlur * 2.2 + 6);
  const w = Math.ceil(baseSize * 0.72 + pad * 2);
  const h = Math.ceil(baseSize + pad * 2);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  if (!g) return c;

  const cx = w / 2;
  const cy = h / 2;

  if (softBlur > 0) {
    g.filter = `blur(${softBlur}px)`;
  }
  if (glowBlur > 0) {
    g.shadowColor = glowColor;
    g.shadowBlur = glowBlur;
  }

  g.strokeStyle = color;
  if (char === '0') {
    const rw = baseSize * 0.56;
    const rh = baseSize * 0.86;
    const r = rw * 0.28;
    g.lineWidth = Math.max(1.2, baseSize * 0.14);
    g.beginPath();
    g.roundRect(cx - rw / 2, cy - rh / 2, rw, rh, r);
    g.stroke();
  } else {
    const rh = baseSize * 0.86;
    g.lineWidth = Math.max(1.3, baseSize * 0.14);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx, cy - rh / 2);
    g.lineTo(cx, cy + rh / 2);
    g.stroke();
  }

  return c;
}

function createSpriteSet(layer: Layer): DigitSpriteSet {
  if (layer === 0) {
    return {
      zero: makeDigitSprite('0', 22, 'rgba(14,165,233,0.95)', 'rgba(14,165,233,0.4)', 4, 0),
      one: makeDigitSprite('1', 22, 'rgba(14,165,233,0.95)', 'rgba(14,165,233,0.4)', 4, 0),
      zeroHot: makeDigitSprite('0', 22, 'rgba(218,246,255,1)', 'rgba(56,189,248,0.8)', 6, 0),
      oneHot: makeDigitSprite('1', 22, 'rgba(218,246,255,1)', 'rgba(56,189,248,0.8)', 6, 0),
    };
  }
  if (layer === 1) {
    return {
      zero: makeDigitSprite('0', 30, 'rgba(56,189,248,0.98)', 'rgba(56,189,248,0.85)', 11, 0),
      one: makeDigitSprite('1', 30, 'rgba(56,189,248,0.98)', 'rgba(56,189,248,0.85)', 11, 0),
      zeroHot: makeDigitSprite('0', 30, 'rgba(232,250,255,1)', 'rgba(125,211,252,0.95)', 14, 0),
      oneHot: makeDigitSprite('1', 30, 'rgba(232,250,255,1)', 'rgba(125,211,252,0.95)', 14, 0),
    };
  }
  return {
    zero: makeDigitSprite('0', 54, 'rgba(92,212,255,0.95)', 'rgba(56,189,248,0.85)', 16, 3.2),
    one: makeDigitSprite('1', 54, 'rgba(92,212,255,0.95)', 'rgba(56,189,248,0.85)', 16, 3.2),
    zeroHot: makeDigitSprite('0', 54, 'rgba(220,248,255,1)', 'rgba(56,189,248,0.95)', 18, 2.8),
    oneHot: makeDigitSprite('1', 54, 'rgba(220,248,255,1)', 'rgba(56,189,248,0.95)', 18, 2.8),
  };
}

function createBackdrop(width: number, height: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#021222');
  bgGrad.addColorStop(0.28, '#010a16');
  bgGrad.addColorStop(0.65, '#01060d');
  bgGrad.addColorStop(1, '#010307');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  const topGlow = ctx.createRadialGradient(
    width * 0.52,
    -height * 0.08,
    20,
    width * 0.52,
    height * 0.08,
    Math.max(width * 0.58, 520)
  );
  topGlow.addColorStop(0, 'rgba(14, 165, 233, 0.44)');
  topGlow.addColorStop(0.32, 'rgba(6, 114, 178, 0.21)');
  topGlow.addColorStop(0.68, 'rgba(2, 42, 74, 0.08)');
  topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, width, height);

  const leftGlow = ctx.createRadialGradient(
    width * 0.14,
    height * 0.62,
    10,
    width * 0.14,
    height * 0.62,
    Math.max(width * 0.36, 360)
  );
  leftGlow.addColorStop(0, 'rgba(34, 211, 238, 0.13)');
  leftGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = leftGlow;
  ctx.fillRect(0, 0, width, height);

  return c;
}

function createStream(
  width: number,
  height: number,
  layer: Layer,
  randomY: boolean
): BinaryStream {
  const fontSize =
    layer === 0
      ? 10 + Math.random() * 5
      : layer === 1
        ? 16 + Math.random() * 9
        : 36 + Math.random() * 22;

  const length =
    layer === 0
      ? 13 + Math.floor(Math.random() * 12)
      : layer === 1
        ? 9 + Math.floor(Math.random() * 11)
        : 4 + Math.floor(Math.random() * 4);

  const speed =
    layer === 0
      ? 0.45 + Math.random() * 0.55
      : layer === 1
        ? 0.85 + Math.random() * 1.15
        : 1.55 + Math.random() * 1.45;

  const chars: ('0' | '1')[] = Array.from({ length }, () =>
    Math.random() > 0.42 ? '0' : '1'
  );

  const totalH = length * fontSize * 1.18;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * (height + totalH) - totalH : -totalH - Math.random() * 160,
    speed,
    fontSize,
    length,
    chars,
    layer,
    alpha:
      layer === 0
        ? 0.24 + Math.random() * 0.28
        : layer === 1
          ? 0.56 + Math.random() * 0.34
          : 0.44 + Math.random() * 0.32,
    hasBeam: layer === 1 ? Math.random() > 0.45 : layer === 0 ? Math.random() > 0.72 : false,
    changeTimer: Math.random() * 40,
    highlightIndex: Math.floor(Math.random() * length),
  };
}

/**
 * High-performance 3-plane depth-of-field falling binary rain background.
 * Uses pre-rendered glowing glyph sprites + cached backdrop canvas so scrolling
 * and animation stay silky smooth (no per-frame shadowBlur or CSS filter).
 */
export function BackgroundFX() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let backdrop = createBackdrop(width, height);

    const sprites: Record<Layer, DigitSpriteSet> = {
      0: createSpriteSet(0),
      1: createSpriteSet(1),
      2: createSpriteSet(2),
    };
    const spriteBaseSize: Record<Layer, number> = { 0: 22, 1: 30, 2: 54 };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      backdrop = createBackdrop(width, height);
    };

    resize();

    const farCount = Math.min(36, Math.max(18, Math.floor(width / 38)));
    const midCount = Math.min(28, Math.max(14, Math.floor(width / 52)));
    const nearCount = Math.min(7, Math.max(3, Math.floor(width / 230)));

    const streams: BinaryStream[] = [
      ...Array.from({ length: farCount }, () => createStream(width, height, 0, true)),
      ...Array.from({ length: midCount }, () => createStream(width, height, 1, true)),
      ...Array.from({ length: nearCount }, () => createStream(width, height, 2, true)),
    ];

    window.addEventListener('resize', resize);

    let lastTime = performance.now();

    const drawScene = (now: number) => {
      const dt = Math.min(2.2, (now - lastTime) / 16.667);
      lastTime = now;

      // Blit cached backdrop gradient + volumetric spotlight in one call
      ctx.globalAlpha = 1;
      ctx.drawImage(backdrop, 0, 0, width, height);

      for (const s of streams) {
        const stepY = s.fontSize * 1.18;
        const streamHeight = s.length * stepY;

        if (s.hasBeam) {
          ctx.globalAlpha = s.layer === 1 ? 0.14 : 0.06;
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(s.x - s.fontSize * 0.14, s.y, s.fontSize * 0.28, streamHeight);
        }

        const set = sprites[s.layer];
        const scale = s.fontSize / spriteBaseSize[s.layer];
        const dxNorm = (s.x - width * 0.52) / (width * 0.5);
        const spotBoost = Math.max(0, 1 - dxNorm * dxNorm) * 0.22;

        for (let i = 0; i < s.length; i++) {
          const cy = s.y + i * stepY;
          if (cy < -s.fontSize * 2 || cy > height + s.fontSize * 2) continue;

          const progress = i / Math.max(1, s.length - 1);
          const edgeFade = Math.sin(progress * Math.PI);
          const isHot = i === s.highlightIndex || (s.layer === 1 && i === s.length - 2);

          const digitAlpha = Math.min(
            1,
            (s.alpha * (0.3 + edgeFade * 0.7) + spotBoost * edgeFade) *
              (isHot ? 1.4 : 1)
          );

          const img =
            s.chars[i] === '0'
              ? isHot
                ? set.zeroHot
                : set.zero
              : isHot
                ? set.oneHot
                : set.one;

          const dw = img.width * scale;
          const dh = img.height * scale;

          ctx.globalAlpha = digitAlpha;
          ctx.drawImage(img, s.x - dw / 2, cy - dh / 2, dw, dh);
        }

        if (!prefersReduced) {
          s.y += s.speed * dt;
          s.changeTimer -= dt;
          if (s.changeTimer <= 0) {
            const idx = Math.floor(Math.random() * s.length);
            s.chars[idx] = s.chars[idx] === '0' ? '1' : '0';
            if (Math.random() > 0.72) {
              s.highlightIndex = Math.floor(Math.random() * s.length);
            }
            s.changeTimer =
              s.layer === 2 ? 28 + Math.random() * 25 : 14 + Math.random() * 22;
          }

          if (s.y > height + 40) {
            Object.assign(s, createStream(width, height, s.layer, false));
          }
        }
      }

      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        animId = requestAnimationFrame(drawScene);
      }
    };

    animId = requestAnimationFrame(drawScene);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ transform: 'translateZ(0)', willChange: 'transform' }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
