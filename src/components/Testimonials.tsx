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
            <span className="testimonial-card__quote" aria-hidden="true">&ldquo;</span>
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
              <span className="testimonial-card__source">
                <svg viewBox="0 0 48 48" width="13" height="13" aria-hidden="true">
                  <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l6-6C34.5 5.1 29.5 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.4-.1-2.7-.4-3.5z" />
                  <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 18.9 13 24 13c3.1 0 5.8 1.1 8 3l6-6C34.5 5.1 29.5 3 24 3 16.3 3 9.7 7.3 6.3 14.7z" />
                  <path fill="#4CAF50" d="M24 45c5.4 0 10.3-2.1 14-5.5l-6.5-5.3C29.5 36 26.9 37 24 37c-5.2 0-9.6-3.3-11.3-8l-6.6 5.1C9.6 40.5 16.3 45 24 45z" />
                  <path fill="#1976D2" d="M43.6 20.5H24v8h11.3c-.8 2.3-2.3 4.3-4.3 5.7l6.5 5.3C41.9 36 44 30.5 44 24c0-1.4-.1-2.7-.4-3.5z" />
                </svg>
                Posted on {r.source}
              </span>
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
          position: relative;
          overflow: hidden;
          display: flex; flex-direction: column; gap: 1.25rem;
          margin: 0;
          transition: transform var(--dur-fast) var(--ease-luxury), border-color var(--dur-fast) var(--ease-luxury),
            box-shadow var(--dur-fast) var(--ease-luxury);
        }
        .testimonial-card__quote {
          position: absolute;
          top: -1.25rem;
          right: 1rem;
          font-family: var(--font-display);
          font-size: 6rem;
          line-height: 1;
          color: var(--color-gold);
          opacity: 0.14;
          pointer-events: none;
        }
        .testimonial-card:hover {
          transform: translateY(-6px);
          border-color: var(--color-gold);
          box-shadow: 0 18px 32px rgba(17, 17, 17, 0.1);
        }
        .testimonial-card__stars { display: flex; gap: 0.2rem; color: var(--color-gold); }
        .testimonial-card blockquote {
          margin: 0; font-family: var(--font-display); font-size: 1.15rem; line-height: 1.5;
          color: var(--color-fg);
        }
        .testimonial-card figcaption { display: flex; flex-direction: column; gap: 0.3rem; margin-top: auto; position: relative; }
        .testimonial-card__name { font-size: var(--fs-small); letter-spacing: 0.04em; text-transform: uppercase; }
        .testimonial-card__source {
          display: flex; align-items: center; gap: 0.4rem;
          font-size: 0.75rem; color: var(--color-fg-muted);
        }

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
