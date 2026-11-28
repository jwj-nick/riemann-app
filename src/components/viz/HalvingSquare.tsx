import { useState } from 'react';
import { useTranslation } from 'react-i18next';

/** 무한히 더하기: ½ + ¼ + ⅛ + … 이 정사각형 하나를 채워 가는 그림 (수렴의 직관). */
export default function HalvingSquare() {
  const { t } = useTranslation();
  const [n, setN] = useState(3);
  const S = 240;
  // 직사각형 조각: 번갈아 가로/세로로 절반씩
  const rects: { x: number; y: number; w: number; h: number }[] = [];
  let x = 0;
  let y = 0;
  let w = S;
  let h = S;
  for (let k = 0; k < n; k++) {
    if (k % 2 === 0) {
      rects.push({ x, y, w: w / 2, h });
      x += w / 2;
      w /= 2;
    } else {
      rects.push({ x, y, w, h: h / 2 });
      y += h / 2;
      h /= 2;
    }
  }
  const sum = 1 - 2 ** -n;
  return (
    <figure className="viz">
      <figcaption>
        <strong>{t('halving.title')}</strong>
        <span className="kval">{sum.toFixed(6)}</span>
      </figcaption>
      <svg viewBox={`-2 -2 ${S + 4} ${S + 4}`} className="halving">
        <rect x={0} y={0} width={S} height={S} className="whole" />
        {rects.map((r, i) => (
          <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} className={`piece p${i % 4}`} />
        ))}
      </svg>
      <p className="note formula">
        {Array.from({ length: Math.min(n, 6) }, (_, k) => `1/${2 ** (k + 1)}`).join(' + ')}
        {n > 6 ? ' + …' : ''} = {sum.toFixed(6)}
      </p>
      <input type="range" className="slider" min={1} max={20} value={n} onChange={(e) => setN(Number(e.target.value))} aria-label="n" />
      <p className="note">{t('halving.note', { n, gap: (2 ** -n).toPrecision(2) })}</p>
    </figure>
  );
}
