import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import VideoGrid from '../components/VideoGrid';
import { formatTimeAgo } from '../utils/format';
import './Library.css';

export const LikedPage = () => {
  const { likedVideos } = useApp();
  return (
    <LibraryPage
      title="Liked videos"
      icon={<svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1.91l-.01-.01L23 10z"/></svg>}
      videos={likedVideos}
      emptyMsg="Videos you like will appear here"
    />
  );
};

export const SavedPage = () => {
  const { savedVideos } = useApp();
  return (
    <LibraryPage
      title="Watch Later"
      icon={<svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>}
      videos={savedVideos}
      emptyMsg="Save videos to watch later"
    />
  );
};

export const HistoryPage = () => {
  const { history, clearHistory } = useApp();
  return (
    <LibraryPage
      title="Watch history"
      icon={<svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor"><path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg>}
      videos={history}
      emptyMsg="Videos you watch will appear here"
      onClear={clearHistory}
    />
  );
};

const LibraryPage = ({ title, icon, videos, emptyMsg, onClear }) => (
  <div className="library-page">
    <div className="library-header">
      <div className="library-title-row">
        <span className="library-icon">{icon}</span>
        <h1>{title}</h1>
        <span className="library-count">{videos.length}</span>
      </div>
      {onClear && videos.length > 0 && (
        <button className="btn btn-ghost" onClick={onClear}>Clear all</button>
      )}
    </div>

    {videos.length === 0 ? (
      <div className="library-empty">
        <div className="empty-icon">{icon}</div>
        <p>{emptyMsg}</p>
        <Link to="/" className="btn btn-primary">Browse videos</Link>
      </div>
    ) : (
      <VideoGrid videos={videos} layout="grid" />
    )}
  </div>
);
