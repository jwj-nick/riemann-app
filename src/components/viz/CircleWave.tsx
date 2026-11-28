import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCanvas, readVar } from './useCanvas';

/** 원운동 → 파동: 원 위를 도는 점(위상자)의 높이를 시간축에 펼치면 사인파가 된다. */
export default function CircleWave() {
  const { t } = useTranslation();
  const [theta, setTheta] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = (now - prev) / 1000;
      prev = now;
      setTheta((x) => (x + dt * speed * 1.6) % (Math.PI * 40));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  const canvasRef = useCanvas(
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const c = { grid: readVar('--grid'), text: readVar('--muted'), fg: readVar('--fg'), a: readVar('--accent'), p: readVar('--prime') };
      const r = Math.min(h * 0.38, w * 0.16);
      const cx = r + 14;
      const cy = h / 2;
      const x0 = cx + r + 24;
      const span = w - x0 - 8;
      // 원
      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.moveTo(cx - r - 6, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();
      const px = cx + r * Math.cos(theta);
      const py = cy - r * Math.sin(theta);
      // 화살표(위상자)
      ctx.strokeStyle = c.a;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();
      // 높이 투영선
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = c.text;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x0, py);
      ctx.stroke();
      ctx.setLineDash([]);
      // 파동: 왼쪽 끝이 '지금', 오른쪽으로 갈수록 과거
      ctx.strokeStyle = c.p;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= span; i++) {
        const th = theta - (i / span) * Math.PI * 4;
        const y = cy - r * Math.sin(th);
        i ? ctx.lineTo(x0 + i, y) : ctx.moveTo(x0 + i, y);
      }
      ctx.stroke();
      ctx.fillStyle = c.a;
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c.p;
      ctx.beginPath();
      ctx.arc(x0, py, 4, 0, Math.PI * 2);
      ctx.fill();
    },
    [theta],
  );

  return (
    <figure className="viz">
      <figcaption>
        <strong>{t('circleWave.title')}</strong>
        <span className="kval">θ = {Math.round(((theta % (2 * Math.PI)) * 180) / Math.PI)}°</span>
      </figcaption>
      <div className="canvas-wrap short">
        <canvas ref={canvasRef} aria-label={t('circleWave.title')} />
      </div>
      <div className="controls">
        <button className="btn" onClick={() => setPlaying((p) => !p)}>
          {playing ? t('common.pause') : t('common.play')}
        </button>
        <span className="seg" role="group" aria-label={t('circleWave.speed')}>
          {[0.5, 1, 2].map((v) => (
            <button key={v} className={v === speed ? 'on' : ''} onClick={() => setSpeed(v)}>
              ×{v}
            </button>
          ))}
        </span>
      </div>
      <p className="note">{t('circleWave.note')}</p>
    </figure>
  );
}
