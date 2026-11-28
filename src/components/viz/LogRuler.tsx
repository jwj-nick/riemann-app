import { useState } from 'react';
import { useTranslation } from 'react-i18next';

/** 로그 = "0이 몇 개냐": 곱하기 10 ↔ 더하기 1. 자연로그는 같은 자를 2.3배로 늘린 것. */
export default function LogRuler() {
  const { t, i18n } = useTranslation();
  const [e, setE] = useState(3);
  const x = 10 ** e;
  const fmt = new Intl.NumberFormat(i18n.language, { maximumFractionDigits: 0 });
  const rows = [1, 2, 3, 6, 9];
  return (
    <figure className="viz">
      <figcaption>
        <strong>{t('logRuler.title')}</strong>
        <span className="kval">x = {fmt.format(x)}</span>
      </figcaption>
      <div className="log-ruler">
        {Array.from({ length: 10 }, (_, k) => (
          <span key={k} className={k <= e ? 'tick on' : 'tick'}>
            {k}
          </span>
        ))}
      </div>
      <input type="range" className="slider" min={0} max={9} step={0.01} value={e} onChange={(ev) => setE(Number(ev.target.value))} aria-label="log" />
      <table className="mini-table">
        <thead>
          <tr>
            <th>x</th>
            <th>{t('logRuler.zeros')}</th>
            <th>log₁₀ x</th>
            <th>ln x</th>
          </tr>
        </thead>
        <tbody>
          <tr className="current">
            <td>{fmt.format(x)}</td>
            <td>—</td>
            <td>{e.toFixed(2)}</td>
            <td>{(e * Math.LN10).toFixed(2)}</td>
          </tr>
          {rows.map((k) => (
            <tr key={k}>
              <td>{fmt.format(10 ** k)}</td>
              <td>{k}</td>
              <td>{k}</td>
              <td>{(k * Math.LN10).toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">{t('logRuler.note')}</p>
    </figure>
  );
}
