import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Prose from '../components/Prose';
import LogRuler from '../components/viz/LogRuler';
import HalvingSquare from '../components/viz/HalvingSquare';
import CircleWave from '../components/viz/CircleWave';
import ko from '../../content/ko/warmup.md';
import en from '../../content/en/warmup.md';

/** 준비 운동: 함수·로그·무한합·원운동. Stage 1 전에 기초 도구를 그림으로. */
export default function WarmUp() {
  const { t, i18n } = useTranslation();
  return (
    <article className="page stage">
      <p className="eyebrow">{t('warmup.title')}</p>
      <Prose
        segments={i18n.language === 'en' ? en : ko}
        graphics={{ 'log-ruler': <LogRuler />, 'halving-square': <HalvingSquare />, 'circle-wave': <CircleWave /> }}
      />
      <nav className="stage-nav">
        <Link to="/stage/0">← {t('stages.0')}</Link>
        <Link to="/stage/1">{t('stages.1')} →</Link>
      </nav>
    </article>
  );
}
