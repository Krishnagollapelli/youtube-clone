import { format } from 'timeago.js';
import numeral from 'numeral';

export const formatCount = (count) => {
  if (!count) return '0';
  const num = parseInt(count, 10);
  if (num >= 1_000_000_000) return numeral(num).format('0.0b').toUpperCase();
  if (num >= 1_000_000) return numeral(num).format('0.0a').toUpperCase();
  if (num >= 10_000) return numeral(num).format('0.0a').toUpperCase();
  return numeral(num).format('0,0');
};

export const formatTimeAgo = (dateStr) => format(new Date(dateStr));

export const formatDuration = (iso) => {
  if (!iso) return '';
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return '';
  const h = parseInt(match[1] || 0);
  const m = parseInt(match[2] || 0);
  const s = parseInt(match[3] || 0);
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
};

export const formatFullDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
};

export const truncate = (str, max) => {
  if (!str) return '';
  return str.length > max ? str.slice(0, max) + '…' : str;
};
