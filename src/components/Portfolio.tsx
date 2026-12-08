import { useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

type Category = 'Hair Styling' | 'Colour' | 'Bridal & Makeup';

const CATEGORIES: Category[] = ['Hair Styling', 'Colour', 'Bridal & Makeup'];

type Item = {
  id: number;
  category: Category;
  src: string;
  alt: string;
  fit: 'cover' | 'contain';
  bg?: string;
};

// Every image here is a real, authentic Metro The Salon photograph.
const ITEMS: Item[] = [
  {
    id: 1,
    category: 'Hair Styling',
    src: '/images/portfolio/hair-styling-1.jpg',
    alt: 'Voluminous blow-dry styling result at Metro The Salon',
    fit: 'cover',
  },
  {
    id: 2,
    category: 'Colour',
    src: '/images/portfolio/colour-1.webp',
    alt: 'Warm balayage colour result at Metro The Salon',
    fit: 'contain',
    bg: 'var(--color-charcoal)',
  },
  {
    id: 3,
    category: 'Colour',
    src: '/images/portfolio/colour-2.webp',
    alt: 'Rich burgundy hair colour result at Metro The Salon',
    fit: 'contain',
    bg: 'var(--color-beige)',
  },
  {
    id: 4,
    category: 'Bridal & Makeup',
    src: '/images/portfolio/makeup-1.jpg',
    alt: 'Bridal makeup and styling by Metro The Salon',
    fit: 'cover',
  },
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
            onClick={() => setLightboxIndex(i)}
            aria-label={`Open ${item.category} image in lightbox`}
          >
            <span className="portfolio__media" style={{ background: item.bg }}>
              <img src={item.src} alt={item.alt} loading="lazy" style={{ objectFit: item.fit }} />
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
          <div className="lightbox__frame" style={{ background: filtered[lightboxIndex].bg }}>
            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              style={{ objectFit: filtered[lightboxIndex].fit }}
            />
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
        .portfolio__media {
          display: block; width: 100%; aspect-ratio: 4/5; overflow: hidden;
          border-radius: var(--radius-img);
        }
        .portfolio__media img {
          width: 100%; height: 100%; transition: transform 0.6s var(--ease-luxury);
        }
        .portfolio__item:hover .portfolio__media img { transform: scale(1.05); }

        @media (min-width: 640px) {
          .portfolio__grid { grid-template-columns: repeat(4, 1fr); }
        }

        .lightbox {
          position: fixed; inset: 0; z-index: 250;
          background: rgba(17,17,17,0.94);
          display: flex; align-items: center; justify-content: center; gap: 1rem;
          padding: 2rem;
          animation: fadeIn 0.3s var(--ease-luxury);
        }
        .lightbox__frame {
          width: min(90vw, 480px); aspect-ratio: 4/5; display: flex; align-items: center; justify-content: center;
          overflow: hidden; border-radius: var(--radius-img);
        }
        .lightbox__frame img { width: 100%; height: 100%; }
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
