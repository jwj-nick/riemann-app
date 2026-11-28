import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCanvas, readVar } from './useCanvas';

/** 사인파를 더해 사각파 만들기: 매끈한 파동의 합이 뾰족한 계단이 되는 원리 (Stage 6 준비). */
export default function SquareWave() {
  const { t } = useTranslation();
  const [K, setK] = useState(3);

  const canvasRef = useCanvas(
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const c = { grid: readVar('--grid'), text: readVar('--muted'), fg: readVar('--fg'), a: readVar('--accent'), p: readVar('--prime') };
      const cy = h / 2;
      const amp = h * 0.32;
      const X = (u: number) => (u / (4 * Math.PI)) * w;
      ctx.strokeStyle = c.grid;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();
      // 목표 사각파
      ctx.strokeStyle = c.fg;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i <= w; i++) {
        const u = (i / w) * 4 * Math.PI;
        const y = cy - amp * Math.sign(Math.sin(u));
        i ? ctx.lineTo(i, y) : ctx.moveTo(i, y);
      }
      ctx.stroke();
      // 가장 최근에 더한 사인파 하나 (흐리게)
      const kLast = 2 * K - 1;
      ctx.strokeStyle = c.p;
      ctx.globalAlpha = 0.6;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= w; i++) {
        const u = (i / w) * 4 * Math.PI;
        const y = cy - amp * (4 / Math.PI) * (Math.sin(kLast * u) / kLast);
        i ? ctx.lineTo(i, y) : ctx.moveTo(i, y);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
      // 합
      ctx.strokeStyle = c.a;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= w; i++) {
        const u = (i / w) * 4 * Math.PI;
        let s = 0;
        for (let k = 1; k <= K; k++) s += Math.sin((2 * k - 1) * u) / (2 * k - 1);
        const y = cy - amp * (4 / Math.PI) * s;
        i ? ctx.lineTo(i, y) : ctx.moveTo(i, y);
      }
      ctx.stroke();
      void X;
    },
    [K],
  );

  return (
    <figure className="viz">
      <figcaption>
        <strong>{t('squareWave.title')}</strong>
        <span className="kval">{t('squareWave.count', { k: K })}</span>
      </figcaption>
      <div className="canvas-wrap short">
        <canvas ref={canvasRef} aria-label={t('squareWave.title')} />
      </div>
      <div className="legend">
        <span className="sw fg" /> {t('squareWave.target')}
        <span className="sw accent" /> {t('squareWave.sum')}
        <span className="sw prime" /> {t('squareWave.last')}
      </div>
      <input type="range" className="slider" min={1} max={60} value={K} onChange={(e) => setK(Number(e.target.value))} aria-label="K" />
      <p className="note">{t('squareWave.note')}</p>
    </figure>
  );
}
