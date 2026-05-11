import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchVideos } from '../utils/youtubeApi';
import VideoGrid from '../components/VideoGrid';
import './Search.css';

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'date', label: 'Upload date' },
  { value: 'viewCount', label: 'View count' },
  { value: 'rating', label: 'Rating' },
];

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pageToken, setPageToken] = useState('');
  const [hasMore, setHasMore] = useState(true);
  const [sort, setSort] = useState('relevance');
  const [layout, setLayout] = useState('list');

  const loadResults = useCallback(async (q, token, order, reset) => {
    if (!q) return;
    setLoading(true);
    setError(null);
    try {
      const data = await searchVideos(q, token, order);
      setVideos(prev => reset ? (data.items || []) : [...prev, ...(data.items || [])]);
      setPageToken(data.nextPageToken || '');
      setHasMore(!!data.nextPageToken);
    } catch (e) {
      setError(e.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setVideos([]);
    setPageToken('');
    setHasMore(true);
    loadResults(query, '', sort, true);
  }, [query, sort, loadResults]);

  const handleLoadMore = useCallback(() => {
    if (!loading && hasMore && pageToken) {
      loadResults(query, pageToken, sort, false);
    }
  }, [loading, hasMore, pageToken, query, sort, loadResults]);

  return (
    <div className="search-page">
      <div className="search-header">
        <p className="search-query">Results for "<strong>{query}</strong>"</p>
        <div className="search-controls">
          <div className="sort-select-wrap">
            <label>Sort by:</label>
            <select value={sort} onChange={e => setSort(e.target.value)} className="sort-select">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <div className="layout-btns">
            <button className={`icon-btn${layout === 'list' ? ' active' : ''}`} onClick={() => setLayout('list')} title="List view">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/></svg>
            </button>
            <button className={`icon-btn${layout === 'grid' ? ' active' : ''}`} onClick={() => setLayout('grid')} title="Grid view">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 3v8h8V3H3zm6 6H5V5h4v4zm-6 4v8h8v-8H3zm6 6H5v-4h4v4zm4-16v8h8V3h-8zm6 6h-4V5h4v4zm-6 4v8h8v-8h-8zm6 6h-4v-4h4v4z"/></svg>
            </button>
          </div>
        </div>
      </div>

      {error && <p className="search-error">{error}</p>}

      <VideoGrid
        videos={videos}
        loading={loading}
        hasMore={hasMore}
        onLoadMore={handleLoadMore}
        layout={layout}
      />

      {!loading && !error && videos.length === 0 && query && (
        <div className="no-results">
          <svg viewBox="0 0 24 24" width="64" height="64" fill="currentColor" opacity="0.3"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <h2>No results for "{query}"</h2>
          <p>Try different keywords or check your spelling</p>
        </div>
      )}
    </div>
  );
};

export default Search;
