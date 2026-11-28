import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useZeros } from '../../lib/data';
import { useCanvas, readVar } from './useCanvas';

const N_TAIL = 4000;

/**
 * 화살표 합: s = ½ + it 에서 η(s) = 1 − 1/2ˢ + 1/3ˢ − … 의 각 항은
 * 길이 1/√n, 각도 −t·ln n (+ 짝수 항은 반대 방향) 인 화살표다. 이어 붙인 끝점이 원점이면 영점.
 * (임계선에서는 ζ의 덧셈이 수렴하지 않아, 같은 영점을 갖는 교대급수 η를 쓴다.)
 */
function terms(t: number, n: number): [number, number][] {
  const out: [number, number][] = [];
  for (let k = 1; k <= n; k++) {
    const r = 1 / Math.sqrt(k);
    const a = -t * Math.log(k) + (k % 2 === 0 ? Math.PI : 0);
    out.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  return out;
}

export function etaHalf(t: number, N = N_TAIL): [number, number] {
  let re = 0;
  let im = 0;
  let pre = 0;
  let pim = 0;
  for (let k = 1; k <= N + 1; k++) {
    pre = re;
    pim = im;
    const r = 1 / Math.sqrt(k);
    const a = -t * Math.log(k) + (k % 2 === 0 ? Math.PI : 0);
    re += r * Math.cos(a);
    im += r * Math.sin(a);
  }
  return [(re + pre) / 2, (im + pim) / 2]; // 이웃 부분합 평균 → 빠른 수렴
}

export default function PhasorSum() {
  const { t } = useTranslation();
  const { zeros } = useZeros();
  const [T, setT] = useState(10);
  const [M, setM] = useState(12);
  const [playing, setPlaying] = useState(false);
  const arrows = useMemo(() => terms(T, M), [T, M]);
  const end = useMemo(() => etaHalf(T), [T]);
  const mod = Math.hypot(end[0], end[1]);
  const nearZero = zeros ? Array.from(zeros).find((g) => Math.abs(g - T) < 0.15) : undefined;

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = (now - prev) / 1000;
      prev = now;
      let stop = false;
      setT((x) => {
        const nx = x + dt * 1.2;
        if (nx >= 40) stop = true;
        return Math.min(nx, 40);
      });
      if (!stop) raf = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const canvasRef = useCanvas(
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const c = { grid: readVar('--grid'), text: readVar('--muted'), fg: readVar('--fg'), a: readVar('--accent'), p: readVar('--prime') };
      const s = Math.min(w, h) / 3.2;
      const ox = w * 0.38;
      const oy = h / 2;
      const X = (x: number) => ox + x * s;
      const Y = (y: number) => oy - y * s;
      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, oy);
      ctx.lineTo(w, oy);
      ctx.moveTo(ox, 0);
      ctx.lineTo(ox, h);
      ctx.stroke();
      // 화살표 사슬
      let x = 0;
      let y = 0;
      arrows.forEach(([dx, dy], i) => {
        ctx.strokeStyle = i % 2 === 0 ? c.a : c.p;
        ctx.lineWidth = Math.max(1, 3 - i * 0.08);
        ctx.beginPath();
        ctx.moveTo(X(x), Y(y));
        ctx.lineTo(X(x + dx), Y(y + dy));
        ctx.stroke();
        x += dx;
        y += dy;
      });
      // 나머지 항들의 합 (점선)
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = c.text;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(X(x), Y(y));
      ctx.lineTo(X(end[0]), Y(end[1]));
      ctx.stroke();
      ctx.setLineDash([]);
      // 원점과 끝점
      ctx.fillStyle = c.fg;
      ctx.beginPath();
      ctx.arc(X(0), Y(0), 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = mod < 0.05 ? c.p : c.fg;
      ctx.beginPath();
      ctx.arc(X(end[0]), Y(end[1]), mod < 0.05 ? 9 : 5, 0, Math.PI * 2);
      ctx.fill();
    },
    [arrows, end, mod],
  );

  return (
    <figure className="viz">
      <figcaption>
        <strong>{t('phasor.title')}</strong>
        <span className="kval">t = {T.toFixed(2)}</span>
      </figcaption>
      <div className="canvas-wrap">
        <canvas ref={canvasRef} aria-label={t('phasor.title')} />
      </div>
      <p className={mod < 0.05 ? 'note ok' : 'note'}>
        {t('phasor.end', { d: mod.toFixed(3) })}
        {mod < 0.05 && nearZero ? ` — ${t('phasor.zero', { g: nearZero.toFixed(4) })}` : ''}
      </p>
      <label className="beta">
        <span>{t('phasor.height')}</span>
        <input
          type="range"
          className="slider"
          min={0}
          max={40}
          step={0.01}
          value={T}
          onChange={(e) => {
            setPlaying(false);
            setT(Number(e.target.value));
          }}
        />
      </label>
      <label className="beta">
        <span>{t('phasor.arrows', { m: M })}</span>
        <input type="range" className="slider" min={1} max={60} value={M} onChange={(e) => setM(Number(e.target.value))} />
      </label>
      <div className="controls">
        <button className="btn primary" onClick={() => (playing ? setPlaying(false) : (T >= 40 && setT(0), setPlaying(true)))}>
          {playing ? t('common.pause') : t('common.play')}
        </button>
        {[14.1347, 21.022, 25.0109].map((g) => (
          <button key={g} className="btn" onClick={() => (setPlaying(false), setT(g))}>
            t = {g.toFixed(2)}
          </button>
        ))}
      </div>
      <p className="note">{t('phasor.note')}</p>
    </figure>
  );
}
