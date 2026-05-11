import React, { useState, useEffect, useCallback } from 'react';
import { fetchTrendingVideos } from '../utils/youtubeApi';
import VideoGrid from '../components/VideoGrid';
import './Trending.css';

const TABS = [
  { id: '', label: 'Now' },
  { id: '10', label: 'Music' },
  { id: '20', label: 'Gaming' },
  { id: '25', label: 'News' },
  { id: '17', label: 'Sports' },
];

const Trending = () => {
  const [tab, setTab] = useState('');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchTrendingVideos(tab)
      .then(data => setVideos(data.items || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [tab]);

  return (
    <div className="trending-page">
      <div className="trending-hero">
        <svg viewBox="0 0 24 24" width="40" height="40" fill="#ff0000">
          <path d="M17.53 11.2c-.23-.3-.5-.56-.77-.82-.81-.73-1.75-1.22-2.6-1.9-.75-.6-1.44-1.68-1.09-2.71.26-.74.96-1.13 1.47-1.68C13.22 3.5 12.14 3.08 11 3c-.5 1.96.95 3.66 1.42 5.52.15.6.26 1.34-.38 1.73-.37.24-.76.05-1.01-.24-.32-.39-.39-.87-.43-1.35-.14-1.45-.52-3.12-1.6-4.15-.57 1.37-.69 3.46.41 4.66.19.21.41.42.57.65.27.4.5 1 .21 1.43-.36.55-1.15.37-1.64.04C6.47 10.35 5.7 8.68 5.7 7.06c0-.9.26-1.83.58-2.66-.97.77-1.9 1.73-2.57 2.76-.59.9-.97 1.93-1.05 3.04-.13 1.76.46 3.5 1.47 4.93 1.01 1.39 2.42 2.57 4.04 3.15 1.85.66 3.88.76 5.79.22 1.81-.51 3.49-1.62 4.56-3.21.36-.54.65-1.15.82-1.79l-1.31 1.4-.5-3.7z"/>
        </svg>
        <h1>Trending</h1>
      </div>

      <div className="trending-tabs">
        {TABS.map(t => (
          <button key={t.id} className={`chip${tab === t.id ? ' active' : ''}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <VideoGrid videos={videos} loading={loading} hasMore={false} />
    </div>
  );
};

export default Trending;
