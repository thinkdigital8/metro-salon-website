import { useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { reviews } from '@/data/content';

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollBy(dir: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('[data-card]') as HTMLElement | null;
    const width = card ? card.offsetWidth + 24 : 320;
    track.scrollBy({ left: dir * width, behavior: 'smooth' });
  }

  return (
    <div className="testimonials">
      <div className="testimonials__track" ref={trackRef}>
        {reviews.map((r) => (
          <figure className="testimonial-card" data-card key={r.name}>
            <div className="testimonial-card__stars" aria-label={`${r.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={15}
                  strokeWidth={1}
                  fill={i < r.rating ? 'currentColor' : 'none'}
                />
              ))}
            </div>
            <blockquote>{r.text ?? 'Verified Google review.'}</blockquote>
            <figcaption>
              <span className="testimonial-card__name">{r.name}</span>
              <span className="testimonial-card__source">via {r.source}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="testimonials__controls">
        <button onClick={() => scrollBy(-1)} aria-label="Previous review">
          <ChevronLeft size={20} strokeWidth={1.5} />
        </button>
        <button onClick={() => scrollBy(1)} aria-label="Next review">
          <ChevronRight size={20} strokeWidth={1.5} />
        </button>
      </div>

      <style>{`
        .testimonials__track {
          display: flex; gap: 1.5rem; overflow-x: auto; scroll-snap-type: x mandatory;
          padding-bottom: 0.5rem;
          scrollbar-width: none;
        }
        .testimonials__track::-webkit-scrollbar { display: none; }

        .testimonial-card {
          flex: 0 0 auto;
          scroll-snap-align: start;
          width: min(85vw, 380px);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          padding: 2.25rem;
          display: flex; flex-direction: column; gap: 1.25rem;
          margin: 0;
        }
        .testimonial-card__stars { display: flex; gap: 0.2rem; color: var(--color-gold); }
        .testimonial-card blockquote {
          margin: 0; font-family: var(--font-display); font-size: 1.15rem; line-height: 1.5;
          color: var(--color-fg);
        }
        .testimonial-card figcaption { display: flex; flex-direction: column; gap: 0.15rem; margin-top: auto; }
        .testimonial-card__name { font-size: var(--fs-small); letter-spacing: 0.04em; text-transform: uppercase; }
        .testimonial-card__source { font-size: 0.75rem; color: var(--color-fg-muted); }

        .testimonials__controls { display: flex; gap: 0.75rem; margin-top: 2rem; }
        .testimonials__controls button {
          width: 2.75rem; height: 2.75rem; border: 1px solid var(--color-border); background: none; color: var(--color-fg);
          display: flex; align-items: center; justify-content: center;
          transition: all var(--dur-fast) var(--ease-luxury);
        }
        .testimonials__controls button:hover { background: var(--color-fg); color: var(--color-bg); }
      `}</style>
    </div>
  );
}
