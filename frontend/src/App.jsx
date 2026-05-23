import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import SeasonOverview from './pages/SeasonOverview';
import MatchweekJourney from './pages/MatchweekJourney';
import FavouriteMoments from './pages/FavouriteMoments';
import NavBar from './components/NavBar';
import { useLocation } from 'react-router-dom';

function Layout({ children }) {
  const { pathname } = useLocation();
  const showNav = pathname !== '/';

  return (
    <>
      {/* NavBar hidden on landing page — Requirement 6.2 */}
      {showNav && <NavBar />}
      {children}
    </>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/season" element={<SeasonOverview />} />
        <Route path="/matchweeks" element={<MatchweekJourney />} />
        <Route path="/moments" element={<FavouriteMoments />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
