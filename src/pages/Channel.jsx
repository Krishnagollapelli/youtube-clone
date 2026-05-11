import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { fetchChannelById, fetchChannelVideos } from '../utils/youtubeApi';
import { formatCount } from '../utils/format';
import VideoGrid from '../components/VideoGrid';
import './Channel.css';

const Channel = () => {
  const { channelId } = useParams();
  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingVids, setLoadingVids] = useState(true);
  const [pageToken, setPageToken] = useState('');
  const [hasMore, setHasMore] = useState(true);
  const [subscribed, setSubscribed] = useState(false);
  const [tab, setTab] = useState('videos');

  useEffect(() => {
    setLoading(true);
    fetchChannelById(channelId)
      .then(setChannel)
      .catch(console.error)
      .finally(() => setLoading(false));

    loadVideos('', true);
  }, [channelId]);

  const loadVideos = useCallback(async (token, reset) => {
    setLoadingVids(true);
    try {
      const data = await fetchChannelVideos(channelId, token);
      setVideos(prev => reset ? (data.items || []) : [...prev, ...(data.items || [])]);
      setPageToken(data.nextPageToken || '');
      setHasMore(!!data.nextPageToken);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingVids(false);
    }
  }, [channelId]);

  const handleLoadMore = useCallback(() => {
    if (!loadingVids && hasMore && pageToken) loadVideos(pageToken, false);
  }, [loadingVids, hasMore, pageToken, loadVideos]);

  const banner = channel?.brandingSettings?.image?.bannerExternalUrl;
  const avatar = channel?.snippet?.thumbnails?.high?.url;
  const stats = channel?.statistics || {};

  if (loading) return (
    <div className="channel-page">
      <div className="skeleton channel-banner-skeleton" />
      <div className="channel-header">
        <div className="skeleton" style={{ width: 80, height: 80, borderRadius: '50%' }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="skeleton" style={{ height: 20, width: 200 }} />
          <div className="skeleton" style={{ height: 14, width: 140 }} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="channel-page">
      {banner && <div className="channel-banner"><img src={banner} alt="Channel banner" /></div>}

      <div className="channel-header">
        <div className="channel-avatar-xl">
          {avatar ? <img src={avatar} alt={channel?.snippet?.title} /> : <span>{channel?.snippet?.title?.[0]}</span>}
        </div>
        <div className="channel-details">
          <h1 className="channel-title">{channel?.snippet?.title}</h1>
          <div className="channel-meta">
            {channel?.snippet?.customUrl && <span>{channel.snippet.customUrl}</span>}
            {stats.subscriberCount && <span>{formatCount(stats.subscriberCount)} subscribers</span>}
            {stats.videoCount && <span>{formatCount(stats.videoCount)} videos</span>}
          </div>
          {channel?.snippet?.description && (
            <p className="channel-desc">{channel.snippet.description.slice(0, 200)}{channel.snippet.description.length > 200 ? '…' : ''}</p>
          )}
        </div>
        <button
          className={`btn-subscribe${subscribed ? ' subscribed' : ''}`}
          onClick={() => setSubscribed(s => !s)}
          style={{ flexShrink: 0 }}
        >
          {subscribed ? 'Subscribed' : 'Subscribe'}
        </button>
      </div>

      <div className="channel-tabs">
        {['videos', 'about'].map(t => (
          <button key={t} className={`channel-tab${tab === t ? ' active' : ''}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="channel-content">
        {tab === 'videos' && (
          <VideoGrid
            videos={videos}
            loading={loadingVids}
            hasMore={hasMore}
            onLoadMore={handleLoadMore}
          />
        )}
        {tab === 'about' && (
          <div className="channel-about">
            <h3>Description</h3>
            <p>{channel?.snippet?.description || 'No description available.'}</p>
            <h3>Stats</h3>
            <ul>
              {stats.viewCount && <li>Total views: {formatCount(stats.viewCount)}</li>}
              {stats.subscriberCount && <li>Subscribers: {formatCount(stats.subscriberCount)}</li>}
              {stats.videoCount && <li>Videos: {formatCount(stats.videoCount)}</li>}
              {channel?.snippet?.publishedAt && (
                <li>Joined: {new Date(channel.snippet.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</li>
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Channel;
