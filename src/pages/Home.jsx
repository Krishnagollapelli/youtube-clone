import React, { useState, useEffect, useCallback } from 'react';
import { fetchTrendingVideos } from '../utils/youtubeApi';
import VideoGrid from '../components/VideoGrid';
import CategoryBar from '../components/CategoryBar';
import './Home.css';

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('');
  const [pageToken, setPageToken] = useState('');
  const [hasMore, setHasMore] = useState(true);

  const loadVideos = useCallback(async (cat, token, reset) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTrendingVideos(cat, token);
      setVideos(prev => reset ? data.items : [...prev, ...data.items]);
      setPageToken(data.nextPageToken || '');
      setHasMore(!!data.nextPageToken);
    } catch (e) {
      setError(e.message || 'Failed to load videos. Check your API key.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVideos(category, '', true);
  }, [category, loadVideos]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setVideos([]);
    setPageToken('');
    setHasMore(true);
  };

  const handleLoadMore = useCallback(() => {
    if (!loading && hasMore && pageToken) {
      loadVideos(category, pageToken, false);
    }
  }, [loading, hasMore, pageToken, category, loadVideos]);

  return (
    <div className="home-page">
      <CategoryBar active={category} onChange={handleCategoryChange} />

      {error && (
        <div className="error-banner">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
          <div>
            <p><strong>API Error:</strong> {error}</p>
            <p style={{fontSize: 13, marginTop: 4, color: 'var(--text-secondary)'}}>
              Make sure your <code>REACT_APP_YOUTUBE_API_KEY</code> is set in <code>.env</code>
            </p>
          </div>
          <button className="btn btn-ghost" onClick={() => loadVideos(category, '', true)}>Retry</button>
        </div>
      )}

      <VideoGrid
        videos={videos}
        loading={loading}
        hasMore={hasMore}
        onLoadMore={handleLoadMore}
      />
    </div>
  );
};

export default Home;
