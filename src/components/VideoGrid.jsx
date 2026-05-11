import React, { useEffect, useRef } from 'react';
import VideoCard from './VideoCard';
import './VideoGrid.css';

const VideoCardSkeleton = () => (
  <div className="video-card-skeleton">
    <div className="skeleton skeleton-thumb" />
    <div style={{ display: 'flex', gap: 12, padding: '0 0 4px' }}>
      <div className="skeleton" style={{ width: 36, height: 36, borderRadius: '50%', flexShrink: 0 }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="skeleton skeleton-row" style={{ width: '90%' }} />
        <div className="skeleton skeleton-row" style={{ width: '60%' }} />
        <div className="skeleton skeleton-row" style={{ width: '45%' }} />
      </div>
    </div>
  </div>
);

const VideoGrid = ({ videos = [], loading, hasMore, onLoadMore, layout = 'grid', cols }) => {
  const loaderRef = useRef(null);

  useEffect(() => {
    if (!hasMore || loading) return;
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) onLoadMore?.(); },
      { threshold: 0.1 }
    );
    const el = loaderRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [hasMore, loading, onLoadMore]);

  return (
    <div className={`video-grid layout-${layout}${cols ? ` cols-${cols}` : ''}`}>
      {videos.map((video, i) => (
        <VideoCard key={(video.id?.videoId || video.id) + i} video={video} layout={layout} />
      ))}
      {loading && Array.from({ length: 12 }).map((_, i) => (
        <VideoCardSkeleton key={`sk-${i}`} />
      ))}
      {hasMore && !loading && <div ref={loaderRef} className="load-trigger" />}
    </div>
  );
};

export default VideoGrid;
