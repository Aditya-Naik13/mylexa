import { useEffect, useRef, useState } from 'react';
import { PHOTO_INTERVAL_MS, PHOTO_CROSSFADE_MS, PHOTO_ZOOM_SCALE } from '../../config/constants';
import { usePhotoCycle } from '../../hooks/usePhotoCycle';

// Drop image files in src/assets/photos/ — no manifest to maintain, Vite
// discovers them at build time. Keep them near 1280x800 and reasonably
// compressed; this tablet's chip pays real decode cost for large originals.
const photoModules = import.meta.glob(
  '/src/assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' },
) as Record<string, string>;

const PHOTOS = Object.values(photoModules);

type Layers = [string | null, string | null];

export function PhotoBackground() {
  const index = usePhotoCycle(PHOTOS.length, PHOTO_INTERVAL_MS);
  const [layers, setLayers] = useState<Layers>([PHOTOS[0] ?? null, null]);
  const [front, setFront] = useState<0 | 1>(0);
  const lastIndex = useRef(0);

  useEffect(() => {
    if (PHOTOS.length < 2 || index === lastIndex.current) return;
    lastIndex.current = index;

    const back = front === 0 ? 1 : 0;
    setLayers(prev => {
      const next: Layers = [...prev] as Layers;
      next[back] = PHOTOS[index];
      return next;
    });

    // Double rAF: let the browser paint the new photo at opacity 0 first,
    // so flipping `front` actually transitions instead of snapping.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setFront(back));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  if (PHOTOS.length === 0) {
    return <div style={{ position: 'fixed', inset: 0, background: 'var(--bg-base)', zIndex: 0 }} />;
  }

  return (
    <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', zIndex: 0, background: '#000' }}>
      {layers.map((src, i) => (
        src && (
          <div
            key={i}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: front === i ? 1 : 0,
              transition: `opacity ${PHOTO_CROSSFADE_MS}ms ease`,
            }}
          >
            <img
              key={src}
              src={src}
              alt=""
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                animation: `photo-zoom ${PHOTO_INTERVAL_MS}ms ease-out forwards`,
                ['--photo-zoom-scale' as string]: PHOTO_ZOOM_SCALE,
              }}
            />
          </div>
        )
      ))}
    </div>
  );
}
