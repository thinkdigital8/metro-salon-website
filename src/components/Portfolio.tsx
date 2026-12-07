import { useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

type Category = 'Haircuts' | 'Colour' | 'Styling' | 'Nail Artistry' | 'Salon Life';

const CATEGORIES: Category[] = ['Haircuts', 'Colour', 'Styling', 'Nail Artistry', 'Salon Life'];

type Item = { id: number; category: Category; ratio: string };

const ITEMS: Item[] = [
  { id: 1, category: 'Haircuts', ratio: '4/5' },
  { id: 2, category: 'Colour', ratio: '1/1' },
  { id: 3, category: 'Styling', ratio: '3/4' },
  { id: 4, category: 'Nail Artistry', ratio: '1/1' },
  { id: 5, category: 'Salon Life', ratio: '4/5' },
  { id: 6, category: 'Haircuts', ratio: '3/4' },
  { id: 7, category: 'Colour', ratio: '4/5' },
  { id: 8, category: 'Styling', ratio: '1/1' },
  { id: 9, category: 'Nail Artistry', ratio: '4/5' },
  { id: 10, category: 'Salon Life', ratio: '3/4' },
  { id: 11, category: 'Haircuts', ratio: '1/1' },
  { id: 12, category: 'Colour', ratio: '3/4' },
];

export default function Portfolio() {
  const [active, setActive] = useState<Category | 'All'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === 'All' ? ITEMS : ITEMS.filter((i) => i.category === active)),
    [active]
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, filtered.length]);

  useEffect(() => {
    document.documentElement.style.overflow = lightboxIndex !== null ? 'hidden' : '';
  }, [lightboxIndex]);

  return (
    <div className="portfolio">
      <div className="portfolio__filters" role="tablist" aria-label="Portfolio categories">
        <button
          className={active === 'All' ? 'is-active' : ''}
          onClick={() => setActive('All')}
          role="tab"
          aria-selected={active === 'All'}
        >
          All Work
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={active === c ? 'is-active' : ''}
            onClick={() => setActive(c)}
            role="tab"
            aria-selected={active === c}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="portfolio__grid">
        {filtered.map((item, i) => (
          <button
            key={item.id}
            className="portfolio__item"
            style={{ aspectRatio: item.ratio }}
            onClick={() => setLightboxIndex(i)}
            aria-label={`Open ${item.category} image ${item.id} in lightbox`}
          >
            <span className="placeholder-media portfolio__media">
              <span className="placeholder-tag">{item.category} Placeholder</span>
            </span>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Portfolio image viewer">
          <button className="lightbox__close" onClick={() => setLightboxIndex(null)} aria-label="Close">
            <X size={22} strokeWidth={1.5} />
          </button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            onClick={() => setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length))}
            aria-label="Previous image"
          >
            <ChevronLeft size={28} strokeWidth={1.25} />
          </button>
          <div className="lightbox__frame placeholder-media" style={{ aspectRatio: '4/5' }}>
            <span className="placeholder-tag">
              {filtered[lightboxIndex].category} — Portfolio Photography Placeholder
            </span>
          </div>
          <button
            className="lightbox__nav lightbox__nav--next"
            onClick={() => setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length))}
            aria-label="Next image"
          >
            <ChevronRight size={28} strokeWidth={1.25} />
          </button>
        </div>
      )}

      <style>{`
        .portfolio__filters {
          display: flex; flex-wrap: wrap; gap: 0.75rem;
          margin-bottom: 2.5rem;
        }
        .portfolio__filters button {
          background: none; border: 1px solid var(--color-border); color: var(--color-fg-muted);
          font-size: var(--fs-small); letter-spacing: 0.08em; text-transform: uppercase;
          padding: 0.6em 1.2em; transition: all var(--dur-fast) var(--ease-luxury);
        }
        .portfolio__filters button:hover { border-color: var(--color-accent); color: var(--color-fg); }
        .portfolio__filters button.is-active {
          background: var(--color-fg); color: var(--color-bg); border-color: var(--color-fg);
        }

        .portfolio__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }
        .portfolio__item {
          border: none; background: none; padding: 0; width: 100%; display: block;
          overflow: hidden;
        }
        .portfolio__media { width: 100%; height: 100%; transition: transform 0.6s var(--ease-luxury); }
        .portfolio__item:hover .portfolio__media { transform: scale(1.04); }

        @media (min-width: 640px) {
          .portfolio__grid { grid-template-columns: repeat(3, 1fr); }
          .portfolio__item:nth-child(5n+1) { grid-row: span 2; }
        }
        @media (min-width: 1024px) {
          .portfolio__grid { grid-template-columns: repeat(4, 1fr); }
        }

        .lightbox {
          position: fixed; inset: 0; z-index: 250;
          background: rgba(17,17,17,0.94);
          display: flex; align-items: center; justify-content: center; gap: 1rem;
          padding: 2rem;
          animation: fadeIn 0.3s var(--ease-luxury);
        }
        .lightbox__frame { width: min(90vw, 480px); }
        .lightbox__close {
          position: absolute; top: 1.5rem; right: 1.5rem; background: none; border: none; color: #fff;
        }
        .lightbox__nav {
          background: none; border: none; color: #fff; padding: 0.5rem;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
}
