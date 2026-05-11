import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatCount, formatTimeAgo, formatDuration, truncate } from '../utils/format';
import { useApp } from '../context/AppContext';
import './VideoCard.css';

const VideoCard = ({ video, layout = 'grid' }) => {
  const navigate = useNavigate();
  const { toggleSave, isSaved, showToast } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!video) return null;

  const videoId = video.id?.videoId || video.id;
  const snippet = video.snippet || {};
  const stats = video.statistics || {};

  const title = snippet.title || 'Untitled';
  const channelTitle = snippet.channelTitle || '';
  const channelId = snippet.channelId || '';
  const publishedAt = snippet.publishedAt || '';
  const thumbnail = imgError
    ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
    : (snippet.thumbnails?.high?.url || snippet.thumbnails?.medium?.url || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
  const viewCount = stats.viewCount;
  const duration = video.contentDetails?.duration;

  const handleMenuToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setMenuOpen(o => !o);
  };

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSave(video);
    setMenuOpen(false);
  };

  const handleShare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(`https://www.youtube.com/watch?v=${videoId}`);
    showToast('Link copied!');
    setMenuOpen(false);
  };

  const saved = isSaved(videoId);

  return (
    <div className={`video-card ${layout}`} onMouseLeave={() => setMenuOpen(false)}>
      <Link to={`/watch/${videoId}`} className="video-thumbnail-wrap">
        <img
          src={thumbnail}
          alt={title}
          className="video-thumbnail"
          onError={() => setImgError(true)}
          loading="lazy"
        />
        {duration && (
          <span className="video-duration">{formatDuration(duration)}</span>
        )}
        <div className="video-hover-overlay">
          <svg viewBox="0 0 24 24" width="48" height="48" fill="white"><path d="M8 5v14l11-7z"/></svg>
        </div>
      </Link>

      <div className="video-info">
        {layout === 'grid' && (
          <Link to={`/channel/${channelId}`} className="channel-avatar-sm">
            <div className="avatar-placeholder">{channelTitle[0]?.toUpperCase() || 'C'}</div>
          </Link>
        )}

        <div className="video-meta">
          <Link to={`/watch/${videoId}`} className="video-title" title={title}>
            {truncate(title, layout === 'list' ? 120 : 60)}
          </Link>
          <Link to={`/channel/${channelId}`} className="video-channel">{channelTitle}</Link>
          <div className="video-stats">
            {viewCount && <span>{formatCount(viewCount)} views</span>}
            {viewCount && publishedAt && <span className="dot">·</span>}
            {publishedAt && <span>{formatTimeAgo(publishedAt)}</span>}
          </div>
        </div>

        <div className="video-menu">
          <button className="video-menu-btn icon-btn" onClick={handleMenuToggle} aria-label="More options">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
          </button>
          {menuOpen && (
            <div className="video-menu-dropdown">
              <button onClick={handleSave}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M22 3H2C.9 3 0 3.9 0 5v14c0 1.1.9 2 2 2h20c1.1 0 1.99-.9 1.99-2L24 5c0-1.1-.9-2-2-2zM8 15H6v-2H4v-2h2V9h2v2h2v2H8v2zm7-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm4 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm0-4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/></svg>
                {saved ? 'Remove from Watch Later' : 'Save to Watch Later'}
              </button>
              <button onClick={handleShare}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92c0-1.61-1.31-2.92-2.92-2.92z"/></svg>
                Share
              </button>
              <button onClick={(e) => { e.preventDefault(); navigate(`/watch/${videoId}`); }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                Watch now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
