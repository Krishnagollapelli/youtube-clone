import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Watch from './pages/Watch';
import Search from './pages/Search';
import Channel from './pages/Channel';
import Trending from './pages/Trending';
import { LikedPage, SavedPage, HistoryPage } from './pages/Library';
import './styles/global.css';
import './App.css';

const Layout = () => {
  const { pathname } = useLocation();
  const isWatch = pathname.startsWith('/watch');

  return (
    <div className={`app${isWatch ? ' watch-layout' : ''}`}>
      <Header />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/watch/:videoId" element={<Watch />} />
            <Route path="/search" element={<Search />} />
            <Route path="/channel/:channelId" element={<Channel />} />
            <Route path="/trending" element={<Trending />} />
            <Route path="/liked" element={<LikedPage />} />
            <Route path="/saved" element={<SavedPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/shorts" element={<Home />} />
            <Route path="/subscriptions" element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const NotFound = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', gap: 16, textAlign: 'center' }}>
    <svg viewBox="0 0 24 24" width="64" height="64" fill="currentColor" opacity="0.3">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
    </svg>
    <h2 style={{ fontSize: 24 }}>Page not found</h2>
    <p style={{ color: 'var(--text-secondary)' }}>The page you're looking for doesn't exist.</p>
  </div>
);

const App = () => (
  <BrowserRouter>
    <AppProvider>
      <Layout />
    </AppProvider>
  </BrowserRouter>
);

export default App;
