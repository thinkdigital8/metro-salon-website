const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFine = window.matchMedia('(pointer: fine)').matches;

if (!reduceMotion && isFine) {
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function tick() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  const hoverables = 'a, button, [data-cursor-magnetic]';
  document.addEventListener('mouseover', (e) => {
    const target = (e.target as HTMLElement)?.closest?.(hoverables);
    ring.classList.toggle('is-active', !!target);
  });

  document.querySelectorAll<HTMLElement>('[data-cursor-magnetic]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${relX * 0.25}px, ${relY * 0.35}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  const TILT_STRENGTH = 8;
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * TILT_STRENGTH).toFixed(2)}deg) rotateY(${(
        px * TILT_STRENGTH
      ).toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  const style = document.createElement('style');
  style.textContent = `
    .cursor-dot, .cursor-ring { position: fixed; top: 0; left: 0; pointer-events: none; z-index: 999; border-radius: 50%; }
    .cursor-dot { width: 6px; height: 6px; background: var(--color-gold); margin: -3px; }
    .cursor-ring {
      width: 36px; height: 36px; margin: -18px; border: 1px solid rgba(185,154,107,0.6);
      transition: width 0.25s var(--ease-luxury), height 0.25s var(--ease-luxury), margin 0.25s var(--ease-luxury), border-color 0.25s;
    }
    .cursor-ring.is-active { width: 56px; height: 56px; margin: -28px; border-color: var(--color-gold); }
    [data-cursor-magnetic] { transition: transform 0.2s var(--ease-luxury); }
    @media (max-width: 1023px) { .cursor-dot, .cursor-ring { display: none; } }
  `;
  document.head.appendChild(style);
}
