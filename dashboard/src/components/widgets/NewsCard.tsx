import { useState, useEffect } from 'react';
import { Card } from '../layout/Card';
import type { Headline } from '../../lib/rss';
import { timeAgo } from '../../lib/formatters';
import { StaleDot } from '../ui/StaleDot';

interface Props {
  headlines: Headline[];
  stale: boolean;
}

export function NewsCard({ headlines, stale }: Props) {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  const topCount = Math.min(headlines.length, 5);

  useEffect(() => {
    if (topCount < 2) return;
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setFeaturedIdx(prev => (prev + 1) % topCount);
        setVisible(true);
      }, 500);
    }, 20_000);
    return () => clearInterval(id);
  }, [topCount]);

  // Reset index when headlines refresh
  useEffect(() => {
    setFeaturedIdx(0);
    setVisible(true);
  }, [headlines.length]);

  const featured = headlines[featuredIdx] ?? null;
  const feed = headlines.slice(5, 9);

  return (
    <Card style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%' }}>
      <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 10 }}>
        News {stale && <StaleDot />}
      </div>

      {/* Fading featured story */}
      <div style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.5s ease',
        padding: '10px 12px',
        borderRadius: 10,
        background: 'var(--bg-surface-2)',
        marginBottom: 10,
        flexShrink: 0,
      }}>
        {featured ? (
          <>
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.45, marginBottom: 6 }}>
              {featured.title}
            </div>
            {featured.description && (
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 4,
                display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {featured.description}
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                {featured.source} · {featured.pubDate ? timeAgo(featured.pubDate) : ''}
              </div>
              {topCount > 1 && (
                <div style={{ display: 'flex', gap: 4 }}>
                  {Array.from({ length: topCount }).map((_, i) => (
                    <div key={i} style={{
                      width: i === featuredIdx ? 12 : 4,
                      height: 4,
                      borderRadius: 2,
                      background: i === featuredIdx ? 'var(--text-secondary)' : 'var(--bg-surface-2)',
                      border: '0.5px solid var(--border)',
                      transition: 'width 0.3s ease',
                    }} />
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Loading headlines…</div>
        )}
      </div>

      {/* Static feed of remaining stories */}
      {feed.length > 0 && (
        <>
          <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 6, flexShrink: 0 }}>
            More
          </div>
          <div style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
            {feed.map((h, i) => (
              <div key={i} style={{ padding: '7px 0', borderBottom: '0.5px solid var(--border)' }}>
                <div style={{ fontSize: 12, color: 'var(--text-primary)', lineHeight: 1.4 }}>{h.title}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
                  {h.source} · {h.pubDate ? timeAgo(h.pubDate) : ''}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
}
