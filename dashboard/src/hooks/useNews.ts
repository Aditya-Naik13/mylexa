import { useState, useEffect, useCallback } from 'react';
import type { Headline } from '../lib/rss';
import { POLL_INTERVALS } from '../config/constants';

const BBC_WORLD_RSS = 'https://feeds.bbci.co.uk/news/world/rss.xml';
const RSS2JSON_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(BBC_WORLD_RSS)}`;

interface RSS2JSONItem {
  title: string;
  pubDate: string;
  link: string;
  description: string;
  content: string;
}

interface RSS2JSONResponse {
  status: string;
  items: RSS2JSONItem[];
}

export function useNews(): { headlines: Headline[]; stale: boolean; refetch: () => void } {
  const [headlines, setHeadlines] = useState<Headline[]>([]);
  const [stale, setStale] = useState(false);

  const fetchNews = useCallback(async () => {
    try {
      const res = await fetch(RSS2JSON_URL);
      const json: RSS2JSONResponse = await res.json();
      if (json.status !== 'ok') throw new Error('rss2json error');
      const parsed: Headline[] = json.items.slice(0, 20).map(item => ({
        title: item.title.trim(),
        description: item.description.replace(/<[^>]*>/g, '').trim().slice(0, 220),
        source: 'BBC World',
        pubDate: item.pubDate,
        link: item.link,
      }));
      setHeadlines(parsed);
      setStale(false);
    } catch {
      setStale(true);
    }
  }, []);

  useEffect(() => {
    fetchNews();
    const id = setInterval(fetchNews, POLL_INTERVALS.news);
    return () => clearInterval(id);
  }, [fetchNews]);

  return { headlines, stale, refetch: fetchNews };
}
