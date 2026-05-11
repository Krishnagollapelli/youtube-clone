import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [likedVideos, setLikedVideos] = useState(() => {
    try { return JSON.parse(localStorage.getItem('yt_liked') || '[]'); } catch { return []; }
  });
  const [savedVideos, setSavedVideos] = useState(() => {
    try { return JSON.parse(localStorage.getItem('yt_saved') || '[]'); } catch { return []; }
  });
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('yt_history') || '[]'); } catch { return []; }
  });
  const [toast, setToast] = useState(null);

  useEffect(() => { localStorage.setItem('yt_liked', JSON.stringify(likedVideos)); }, [likedVideos]);
  useEffect(() => { localStorage.setItem('yt_saved', JSON.stringify(savedVideos)); }, [savedVideos]);
  useEffect(() => { localStorage.setItem('yt_history', JSON.stringify(history)); }, [history]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }, []);

  const toggleLike = useCallback((video) => {
    setLikedVideos(prev => {
      const id = video.id?.videoId || video.id;
      const exists = prev.find(v => (v.id?.videoId || v.id) === id);
      if (exists) { showToast('Removed from liked videos'); return prev.filter(v => (v.id?.videoId || v.id) !== id); }
      showToast('Added to liked videos'); return [video, ...prev];
    });
  }, [showToast]);

  const isLiked = useCallback((videoId) => {
    return likedVideos.some(v => (v.id?.videoId || v.id) === videoId);
  }, [likedVideos]);

  const toggleSave = useCallback((video) => {
    setSavedVideos(prev => {
      const id = video.id?.videoId || video.id;
      const exists = prev.find(v => (v.id?.videoId || v.id) === id);
      if (exists) { showToast('Removed from Watch Later'); return prev.filter(v => (v.id?.videoId || v.id) !== id); }
      showToast('Saved to Watch Later'); return [video, ...prev];
    });
  }, [showToast]);

  const isSaved = useCallback((videoId) => {
    return savedVideos.some(v => (v.id?.videoId || v.id) === videoId);
  }, [savedVideos]);

  const addToHistory = useCallback((video) => {
    setHistory(prev => {
      const id = video.id?.videoId || video.id;
      const filtered = prev.filter(v => (v.id?.videoId || v.id) !== id);
      return [{ ...video, watchedAt: new Date().toISOString() }, ...filtered].slice(0, 200);
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]); showToast('Watch history cleared');
  }, [showToast]);

  return (
    <AppContext.Provider value={{
      sidebarOpen, setSidebarOpen,
      searchQuery, setSearchQuery,
      likedVideos, toggleLike, isLiked,
      savedVideos, toggleSave, isSaved,
      history, addToHistory, clearHistory,
      toast, showToast,
    }}>
      {children}
      {toast && <div className="toast">{toast}</div>}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
