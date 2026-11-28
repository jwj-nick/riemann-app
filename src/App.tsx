import { useEffect } from 'react';
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Home from './pages/Home';
import Glossary from './pages/Glossary';
import WarmUp from './pages/WarmUp';
import { setEdition, useEdition } from './lib/edition';
import Stage06 from './stages/Stage06';
import { Stage00, Stage01, Stage02, Stage03, Stage04 } from './stages/basic';
import { Stage05, Stage07, Stage08, Stage09 } from './stages/advanced';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const { t, i18n } = useTranslation();
  const edition = useEdition();
  return (
    <HashRouter>
      <ScrollToTop />
      <header className="topbar">
        <Link to="/" className="brand">
          {t('app.title')}
        </Link>
        <span className="top-actions">
          <Link to="/glossary" className="ghost">
            {t('nav.glossary')}
          </Link>
          <button className={`ghost${edition === 'junior' ? ' on' : ''}`} onClick={() => setEdition(edition === 'junior' ? 'standard' : 'junior')}>
            {edition === 'junior' ? t('nav.junior') : t('nav.standard')}
          </button>
          <button className="ghost" onClick={() => i18n.changeLanguage(i18n.language === 'ko' ? 'en' : 'ko')}>
            {t('nav.lang')}
          </button>
        </span>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/warmup" element={<WarmUp />} />
          <Route path="/stage/0" element={<Stage00 />} />
          <Route path="/stage/1" element={<Stage01 />} />
          <Route path="/stage/2" element={<Stage02 />} />
          <Route path="/stage/3" element={<Stage03 />} />
          <Route path="/stage/4" element={<Stage04 />} />
          <Route path="/stage/5" element={<Stage05 />} />
          <Route path="/stage/6" element={<Stage06 />} />
          <Route path="/stage/7" element={<Stage07 />} />
          <Route path="/stage/8" element={<Stage08 />} />
          <Route path="/stage/9" element={<Stage09 />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </HashRouter>
  );
}
