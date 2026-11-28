import { useTranslation } from 'react-i18next';

/** 전체 지도: 모든 스테이지가 한 문장의 어느 부품인지. */
const STEPS: [string, string][] = [
  ['s1', '1'],
  ['s2', '2'],
  ['s3', '2 · 7'],
  ['s4', '3 · 4 · 5 · 6'],
  ['s5', '7'],
  ['s6', '7 · 8 · 9'],
];

export default function SiteMap() {
  const { t } = useTranslation();
  return (
    <section>
      <h2>{t('map.title')}</h2>
      <ol className="site-map">
        {STEPS.map(([k, st], i) => (
          <li key={k} className={i === STEPS.length - 1 ? 'goal' : ''}>
            {t(`map.${k}`)}
            <span className="stages">Stage {st}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
