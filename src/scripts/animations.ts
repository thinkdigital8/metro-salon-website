import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function splitWords(el: Element) {
  if (el.querySelector('[data-word]')) return;
  const text = el.textContent ?? '';
  el.innerHTML = text
    .split(/\s+/)
    .filter(Boolean)
    .map(
      (word) =>
        `<span class="split-word" style="display:inline-block;overflow:hidden;vertical-align:top;"><span data-word style="display:inline-block;">${word}</span></span>`
    )
    .join(' ');
}

function initSplitHeadings() {
  const els = document.querySelectorAll<HTMLElement>('[data-split]');
  els.forEach((el) => {
    splitWords(el);
    const words = el.querySelectorAll<HTMLElement>('[data-word]');
    if (reduceMotion) return;
    gsap.set(words, { yPercent: 110, opacity: 0 });
    gsap.to(words, {
      yPercent: 0,
      opacity: 1,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.035,
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
    });
  });
}

function initReveals() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reduceMotion) {
    els.forEach((el) => el.classList.add('is-revealed'));
    return;
  }
  els.forEach((el) => {
    const group = el.closest('[data-reveal-group]');
    gsap.fromTo(
      el,
      { y: 42, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: group ?? el,
          start: 'top 82%',
          once: true,
        },
      }
    );
  });
}

function initImageReveals() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal-media]');
  els.forEach((el) => {
    if (reduceMotion) {
      el.style.clipPath = 'inset(0 0 0 0)';
      return;
    }
    gsap.fromTo(
      el,
      { clipPath: 'inset(0 0 100% 0)' },
      {
        clipPath: 'inset(0 0 0% 0)',
        duration: 1.3,
        ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      }
    );
  });
}

function initParallax() {
  if (reduceMotion) return;
  const els = document.querySelectorAll<HTMLElement>('[data-parallax]');
  els.forEach((el) => {
    const strength = parseFloat(el.dataset.parallax || '0.15');
    gsap.to(el, {
      yPercent: strength * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: el.closest('[data-parallax-wrap]') || el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });
}

function initCounters() {
  const els = document.querySelectorAll<HTMLElement>('[data-counter]');
  els.forEach((el) => {
    const target = parseInt(el.dataset.counter || '0', 10);
    if (reduceMotion) {
      el.textContent = String(target);
      return;
    }
    const counter = { value: 0 };
    gsap.to(counter, {
      value: target,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onUpdate: () => {
        el.textContent = String(Math.floor(counter.value));
      },
    });
  });
}

function initMarquee() {
  const marquees = document.querySelectorAll<HTMLElement>('[data-marquee]');
  marquees.forEach((m) => {
    const track = m.querySelector<HTMLElement>('[data-marquee-track]');
    if (!track || reduceMotion) return;
    const distance = track.scrollWidth / 2;
    gsap.to(track, {
      x: -distance,
      duration: distance / 55,
      ease: 'none',
      repeat: -1,
    });
  });
}

function initScrollProgress() {
  const bar = document.querySelector<HTMLElement>('[data-scroll-progress]');
  if (!bar) return;
  gsap.to(bar, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
    },
  });
}

function initHeroEntrance() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero || reduceMotion) return;
  const bg = hero.querySelector<HTMLElement>('[data-hero-bg]');
  if (bg) {
    gsap.fromTo(bg, { scale: 1.18 }, { scale: 1, duration: 2.6, ease: 'power2.out' });
  }
  gsap.to(hero.querySelectorAll('[data-hero-fade]'), {
    opacity: 1,
    y: 0,
    duration: 1.1,
    ease: 'power3.out',
    stagger: 0.12,
    delay: 0.3,
  });
}

function initHorizontalGallery() {
  const wrap = document.querySelector<HTMLElement>('[data-h-scroll]');
  if (!wrap || reduceMotion) return;
  const track = wrap.querySelector<HTMLElement>('[data-h-scroll-track]');
  if (!track) return;
  const distance = () => track.scrollWidth - wrap.clientWidth;
  gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: wrap,
      start: 'top top',
      end: () => `+=${distance()}`,
      scrub: true,
      pin: true,
      invalidateOnRefresh: true,
    },
  });
}

export function initAnimations() {
  initHeroEntrance();
  initSplitHeadings();
  initReveals();
  initImageReveals();
  initParallax();
  initMarquee();
  initScrollProgress();
  initHorizontalGallery();
  initCounters();
  ScrollTrigger.refresh();
}

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  requestAnimationFrame(initAnimations);
} else {
  document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(initAnimations));
}
