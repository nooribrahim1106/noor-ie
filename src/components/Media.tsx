import { useState } from 'react';
import { ImageIcon, Maximize2, X } from 'lucide-react';
import type { MediaItem } from '@/content/types';

export function Figure({ item, wide = false }: { item: MediaItem; wide?: boolean }) {
  const [zoom, setZoom] = useState(false);
  const hasImage = Boolean(item.src);

  return (
    <>
      <figure className={wide ? 'md:col-span-2' : ''}>
        <div className="media-frame group">
          {hasImage ? (
            <>
              <img
                src={item.src}
                alt={item.caption}
                className="block h-auto max-h-[420px] max-w-full w-auto cursor-zoom-in select-none p-3"
                onClick={() => setZoom(true)}
              />
              <button
                type="button"
                aria-label="Enlarge image"
                onClick={() => setZoom(true)}
                className="absolute right-3 top-3 rounded-btn bg-card/95 p-2 text-ink-700 opacity-0 shadow-card transition-opacity group-hover:opacity-100 hover:text-ink-950"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 p-6 text-center">
              <ImageIcon className="h-6 w-6 text-ink-400" />
              <p className="text-xs font-medium text-ink-500">Image placeholder — {item.label}</p>
            </div>
          )}
        </div>
        <figcaption className="mt-3 space-y-0.5 text-sm leading-[1.7] text-ink-600">
          {hasImage ? (
            <>
              <p>{item.caption}</p>
              {item.source && <p className="text-xs italic text-ink-400">Source: {item.source}</p>}
            </>
          ) : (
            <><span className="font-medium text-ink-600">Caption: </span>{item.caption}</>
          )}
        </figcaption>
      </figure>

      {zoom && hasImage && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink-950/95 p-5 sm:p-8" onClick={() => setZoom(false)}>
          <button
            type="button"
            aria-label="Close enlarged image"
            className="absolute right-4 top-4 rounded-full bg-card/15 p-2 text-card transition-colors hover:bg-card/25"
            onClick={() => setZoom(false)}
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={item.src}
            alt={item.caption}
            className="max-h-[calc(100vh-9rem)] max-w-[94vw] rounded-sm2 object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
          {(item.caption || item.source) && (
            <div className="mt-4 max-w-2xl shrink-0 rounded-sm2 bg-black/50 px-4 py-3 text-center text-sm text-card">
              <p>{item.caption}</p>
              {item.source && <p className="mt-1 text-xs italic text-card/65">{item.source}</p>}
            </div>
          )}
        </div>
      )}
    </>
  );
}

export function VideoEmbed({ item }: { item: MediaItem }) {
  if (item.url) {
    return (
      <figure>
        <div className="aspect-video overflow-hidden rounded-card border border-ink-200 bg-card shadow-card">
          <iframe
            src={item.url}
            title={item.caption}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <figcaption className="mt-3 text-sm leading-[1.7] text-ink-500">{item.caption}</figcaption>
      </figure>
    );
  }
  return (
    <figure>
      <div className="flex aspect-video items-center justify-center rounded-card border border-ink-200 bg-card p-4 text-center shadow-card">
        <p className="text-xs font-medium text-ink-500">Video placeholder — {item.label} (YouTube embed will go here)</p>
      </div>
      <figcaption className="mt-3 text-sm leading-[1.7] text-ink-500"><span className="font-medium text-ink-600">Caption: </span>{item.caption}</figcaption>
    </figure>
  );
}
