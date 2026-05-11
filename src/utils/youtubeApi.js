import axios from "axios";

const BASE_URL = "https://www.googleapis.com/youtube/v3";
const API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;

const youtubeApi = axios.create({
  baseURL: BASE_URL,
  params: { key: API_KEY },
});

// ── Videos ──────────────────────────────────────────────────────────────────

export const fetchTrendingVideos = async (
  categoryId = null,
  pageToken = null,
) => {
  const params = {
    part: "snippet,statistics,contentDetails",
    chart: "mostPopular",
    regionCode: "US",
    maxResults: 24,
  };

  if (categoryId) {
    params.videoCategoryId = categoryId;
  }

  if (pageToken) {
    params.pageToken = pageToken;
  }

  const { data } = await youtubeApi.get("/videos", {
    params,
  });

  return data;
};

export const fetchVideoById = async (videoId) => {
  const { data } = await youtubeApi.get("/videos", {
    params: {
      part: "snippet,statistics,contentDetails",
      id: videoId,
    },
  });
  return data.items[0];
};

export const fetchRelatedVideos = async (videoId, pageToken = "") => {
  const { data } = await youtubeApi.get("/search", {
    params: {
      part: "snippet",
      relatedToVideoId: videoId,
      type: "video",
      maxResults: 20,
      pageToken,
    },
  });
  return data;
};

export const searchVideos = async (
  query,
  pageToken = "",
  order = "relevance",
) => {
  const { data } = await youtubeApi.get("/search", {
    params: {
      part: "snippet",
      q: query,
      type: "video",
      maxResults: 24,
      order,
      pageToken,
    },
  });
  return data;
};

// ── Channels ─────────────────────────────────────────────────────────────────

export const fetchChannelById = async (channelId) => {
  const { data } = await youtubeApi.get("/channels", {
    params: {
      part: "snippet,statistics,brandingSettings",
      id: channelId,
    },
  });
  return data.items[0];
};

export const fetchChannelVideos = async (channelId, pageToken = "") => {
  const { data } = await youtubeApi.get("/search", {
    params: {
      part: "snippet",
      channelId,
      type: "video",
      order: "date",
      maxResults: 24,
      pageToken,
    },
  });
  return data;
};

// ── Comments ─────────────────────────────────────────────────────────────────

export const fetchComments = async (videoId, pageToken = "") => {
  const { data } = await youtubeApi.get("/commentThreads", {
    params: {
      part: "snippet,replies",
      videoId,
      maxResults: 20,
      order: "relevance",
      pageToken,
    },
  });
  return data;
};

// ── Categories ───────────────────────────────────────────────────────────────

export const fetchVideoCategories = async () => {
  const { data } = await youtubeApi.get("/videoCategories", {
    params: { part: "snippet", regionCode: "US", hl: "en" },
  });
  return data.items;
};

// ── Playlist ─────────────────────────────────────────────────────────────────

export const fetchPlaylistItems = async (playlistId, pageToken = "") => {
  const { data } = await youtubeApi.get("/playlistItems", {
    params: {
      part: "snippet,contentDetails",
      playlistId,
      maxResults: 50,
      pageToken,
    },
  });
  return data;
};
