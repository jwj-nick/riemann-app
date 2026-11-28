import { useState } from 'react';
import StagePage from './StagePage';
import x6 from '../../content/ko/lv2/stage-06.md';
import j6 from '../../content/ko/junior/stage-06.md';
import ExplicitFormula from '../components/viz/ExplicitFormula';
import PrimeSound from '../components/viz/PrimeSound';
import SquareWave from '../components/viz/SquareWave';
import storyKo from '../../content/ko/stage-06.md';
import storyEn from '../../content/en/stage-06.md';
import lv3Ko from '../../content/ko/stage-06-lv3-derivation.md';
import lv3En from '../../content/en/stage-06-lv3.md';
import lv4Ko from '../../content/ko/stage-06-lv4.md';
import lv4En from '../../content/en/stage-06-lv4.md';

export default function Stage06() {
  const [beta, setBeta] = useState(0.5); // 영점 1의 실수부, 슬라이더·소리 공유
  return (
    <StagePage
      n={6}
      prev={5}
      next={7}
      content={{ lv2: { ko: x6 }, story: { ko: storyKo, en: storyEn }, junior: { ko: j6 }, lv3: { ko: lv3Ko, en: lv3En }, lv4: { ko: lv4Ko, en: lv4En }, lv4Draft: true }}
      graphics={{
        'square-wave': <SquareWave />,
        'explicit-formula': <ExplicitFormula beta={beta} />,
        'prime-sound': <PrimeSound beta={beta} onBeta={setBeta} />,
      }}
    />
  );
}
