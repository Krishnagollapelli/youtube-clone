import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactPlayer from 'react-player/youtube';
import {
  fetchVideoById, fetchRelatedVideos, fetchComments, fetchChannelById
} from '../utils/youtubeApi';
import { formatCount, formatTimeAgo, formatFullDate, formatDuration } from '../utils/format';
import { useApp } from '../context/AppContext';
import VideoCard from '../components/VideoCard';
import './Watch.css';

const Watch = () => {
  const { videoId } = useParams();
  const { toggleLike, isLiked, toggleSave, isSaved, addToHistory } = useApp();

  const [video, setVideo] = useState(null);
  const [channel, setChannel] = useState(null);
  const [related, setRelated] = useState([]);
  const [comments, setComments] = useState([]);
  const [commentToken, setCommentToken] = useState('');
  const [loadingVideo, setLoadingVideo] = useState(true);
  const [loadingRelated, setLoadingRelated] = useState(true);
  const [descExpanded, setDescExpanded] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [showComments, setShowComments] = useState(true);
  const [relatedToken, setRelatedToken] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoadingVideo(true);
    setLoadingRelated(true);
    setVideo(null);
    setChannel(null);
    setRelated([]);
    setComments([]);

    const load = async () => {
      try {
        const v = await fetchVideoById(videoId);
        setVideo(v);
        addToHistory(v);

        if (v?.snippet?.channelId) {
          fetchChannelById(v.snippet.channelId).then(setChannel).catch(() => {});
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingVideo(false);
      }
    };

    const loadRelated = async () => {
      try {
        const data = await fetchRelatedVideos(videoId);
        setRelated(data.items || []);
        setRelatedToken(data.nextPageToken || '');
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingRelated(false);
      }
    };

    const loadComments = async () => {
      try {
        const data = await fetchComments(videoId);
        setComments(data.items || []);
        setCommentToken(data.nextPageToken || '');
      } catch (e) {
        setShowComments(false);
      }
    };

    load();
    loadRelated();
    loadComments();
  }, [videoId]);

  const loadMoreComments = async () => {
    if (!commentToken) return;
    try {
      const data = await fetchComments(videoId, commentToken);
      setComments(prev => [...prev, ...(data.items || [])]);
      setCommentToken(data.nextPageToken || '');
    } catch (e) {}
  };

  const loadMoreRelated = async () => {
    if (!relatedToken) return;
    try {
      const data = await fetchRelatedVideos(videoId, relatedToken);
      setRelated(prev => [...prev, ...(data.items || [])]);
      setRelatedToken(data.nextPageToken || '');
    } catch (e) {}
  };

  const liked = isLiked(videoId);
  const saved = isSaved(videoId);
  const snippet = video?.snippet || {};
  const stats = video?.statistics || {};

  if (loadingVideo) return (
    <div className="watch-page">
      <div className="watch-main">
        <div className="skeleton" style={{ width: '100%', aspectRatio: '16/9', borderRadius: 8 }} />
        <div style={{ padding: '16px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="skeleton" style={{ height: 24, width: '80%' }} />
          <div className="skeleton" style={{ height: 16, width: '40%' }} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="watch-page">
      <div className="watch-main">
        {/* Player */}
        <div className="player-wrap">
          <ReactPlayer
            url={`https://www.youtube.com/watch?v=${videoId}`}
            width="100%"
            height="100%"
            playing={playing}
            controls
            className="react-player"
            config={{ youtube: { playerVars: { showinfo: 1, rel: 0 } } }}
          />
        </div>

        {/* Title & Actions */}
        <div className="video-detail">
          <h1 className="watch-title">{snippet.title}</h1>

          <div className="watch-actions">
            <div className="watch-views">
              <span>{formatCount(stats.viewCount)} views</span>
              <span className="dot">·</span>
              <span>{formatFullDate(snippet.publishedAt)}</span>
            </div>
            <div className="action-buttons">
              <button className={`action-btn${liked ? ' active' : ''}`} onClick={() => toggleLike(video)}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  {liked
                    ? <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1.91l-.01-.01L23 10z"/>
                    : <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2h.01L23 10zm-2 0l-.01.01H19v1l-3.02 7.07L9 19V9.41l6.59-6.58.95 4.55.28 1.02H21v2z"/>
                  }
                </svg>
                <span>{liked ? 'Liked' : 'Like'} {stats.likeCount ? formatCount(stats.likeCount) : ''}</span>
              </button>

              <button className={`action-btn${saved ? ' active' : ''}`} onClick={() => toggleSave(video)}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  {saved
                    ? <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
                    : <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z"/>
                  }
                </svg>
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>

              <button className="action-btn" onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
              }}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92c0-1.61-1.31-2.92-2.92-2.92z"/></svg>
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Channel */}
          <div className="channel-bar">
            <Link to={`/channel/${snippet.channelId}`} className="channel-info">
              <div className="channel-avatar-lg">
                {channel?.snippet?.thumbnails?.default?.url
                  ? <img src={channel.snippet.thumbnails.default.url} alt={snippet.channelTitle} />
                  : <span>{snippet.channelTitle?.[0]?.toUpperCase()}</span>
                }
              </div>
              <div>
                <p className="channel-name">{snippet.channelTitle}</p>
                {channel?.statistics?.subscriberCount && (
                  <p className="channel-subs">{formatCount(channel.statistics.subscriberCount)} subscribers</p>
                )}
              </div>
            </Link>
            <button
              className={`btn-subscribe${subscribed ? ' subscribed' : ''}`}
              onClick={() => setSubscribed(s => !s)}
            >
              {subscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </div>

          {/* Description */}
          <div className={`description${descExpanded ? ' expanded' : ''}`}>
            <p>{snippet.description || 'No description available.'}</p>
            <button className="desc-toggle" onClick={() => setDescExpanded(e => !e)}>
              {descExpanded ? 'Show less' : 'Show more'}
            </button>
          </div>

          {/* Comments */}
          {showComments && (
            <div className="comments-section">
              <h3 className="comments-heading">
                {formatCount(stats.commentCount)} Comments
              </h3>
              {comments.map(c => {
                const top = c.snippet?.topLevelComment?.snippet;
                if (!top) return null;
                return (
                  <div key={c.id} className="comment">
                    <div className="comment-avatar">
                      <img src={top.authorProfileImageUrl} alt={top.authorDisplayName} onError={e => e.target.style.display='none'} />
                      <span>{top.authorDisplayName?.[0]?.toUpperCase()}</span>
                    </div>
                    <div className="comment-body">
                      <div className="comment-header">
                        <span className="comment-author">{top.authorDisplayName}</span>
                        <span className="comment-date">{formatTimeAgo(top.publishedAt)}</span>
                      </div>
                      <p className="comment-text">{top.textDisplay}</p>
                      <div className="comment-actions">
                        <button>
                          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2h.01L23 10zm-2 0l-.01.01H19v1l-3.02 7.07L9 19V9.41l6.59-6.58.95 4.55.28 1.02H21v2z"/></svg>
                          {top.likeCount > 0 && <span>{formatCount(top.likeCount)}</span>}
                        </button>
                        <button>Reply</button>
                      </div>
                      {c.replies?.comments?.length > 0 && (
                        <p className="replies-hint">{c.replies.comments.length} {c.replies.comments.length === 1 ? 'reply' : 'replies'}</p>
                      )}
                    </div>
                  </div>
                );
              })}
              {commentToken && (
                <button className="btn btn-ghost load-more-btn" onClick={loadMoreComments}>
                  Load more comments
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Related */}
      <div className="watch-sidebar">
        <h3 className="related-heading">Up next</h3>
        {loadingRelated
          ? Array.from({ length: 8 }).map((_, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <div className="skeleton" style={{ width: 168, height: 94, borderRadius: 8, flexShrink: 0 }} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div className="skeleton" style={{ height: 13, width: '90%' }} />
                <div className="skeleton" style={{ height: 13, width: '70%' }} />
                <div className="skeleton" style={{ height: 12, width: '50%' }} />
              </div>
            </div>
          ))
          : related.map((v, i) => (
            <VideoCard key={(v.id?.videoId || v.id) + i} video={v} layout="list" />
          ))
        }
        {relatedToken && !loadingRelated && (
          <button className="btn btn-ghost" style={{ width: '100%', marginTop: 8 }} onClick={loadMoreRelated}>
            Show more
          </button>
        )}
      </div>
    </div>
  );
};

export default Watch;
