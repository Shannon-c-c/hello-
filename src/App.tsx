import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import XiaoRCasePage from './pages/XiaoRCasePage';
import RiseCasePage from './pages/RiseCasePage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/xiaor" element={<XiaoRCasePage />} />
        <Route path="/projects/rise" element={<RiseCasePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
