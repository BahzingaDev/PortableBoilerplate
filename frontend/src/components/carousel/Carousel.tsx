import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode, TouchEvent } from 'react';

export interface CarouselSlide {
  id: string;
  image?: string;
  alt?: string;
  title: string;
  description?: string;
  content?: ReactNode;
}

interface CarouselProps {
  slides: readonly CarouselSlide[];
  autoPlay?: boolean;
  interval?: number;
  loop?: boolean;
  showThumbnails?: boolean;
  ariaLabel?: string;
}

export function Carousel({ slides, autoPlay = false, interval = 5000, loop = true, showThumbnails = true, ariaLabel = 'Slideshow' }: CarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const titleId = useId();

  const go = (index: number) => {
    if (!slides.length) return;
    if (loop) setActive((index + slides.length) % slides.length);
    else setActive(Math.max(0, Math.min(slides.length - 1, index)));
  };

  useEffect(() => {
    if (!autoPlay || paused || slides.length < 2) return undefined;
    const timer = window.setInterval(() => setActive((current) => loop ? (current + 1) % slides.length : Math.min(current + 1, slides.length - 1)), interval);
    return () => window.clearInterval(timer);
  }, [autoPlay, interval, loop, paused, slides.length]);

  function handleTouchEnd(event: TouchEvent) {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 45) go(active + (distance < 0 ? 1 : -1));
    touchStart.current = null;
  }

  if (!slides.length) return <div className="carousel-empty">No slides available.</div>;
  const slide = slides[active];

  return (
    <section className="carousel" aria-roledescription="carousel" aria-label={ariaLabel} tabIndex={0} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }} onKeyDown={(event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); go(active - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); go(active + 1); }
      if (event.key === 'Home') { event.preventDefault(); go(0); }
      if (event.key === 'End') { event.preventDefault(); go(slides.length - 1); }
    }}>
      <div className="carousel-viewport" onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; setPaused(true); }} onTouchEnd={(event) => { handleTouchEnd(event); setPaused(false); }}>
        <article className="carousel-slide" role="group" aria-roledescription="slide" aria-label={`${active + 1} of ${slides.length}`}>
          {slide.image && <img src={slide.image} alt={slide.alt ?? ''} />}
          <div className="carousel-caption">
            <h3 id={titleId}>{slide.title}</h3>
            {slide.description && <p>{slide.description}</p>}
            {slide.content}
          </div>
        </article>
        <button className="carousel-control carousel-previous" type="button" aria-label="Previous slide" disabled={!loop && active === 0} onClick={() => go(active - 1)}>‹</button>
        <button className="carousel-control carousel-next" type="button" aria-label="Next slide" disabled={!loop && active === slides.length - 1} onClick={() => go(active + 1)}>›</button>
        <span className="a11y-visually-hidden" aria-live="polite">Slide {active + 1}: {slide.title}</span>
      </div>
      <div className={`carousel-pagination ${showThumbnails ? 'has-thumbnails' : ''}`}>
        {slides.map((item, index) => (
          <button type="button" className={index === active ? 'is-active' : ''} aria-label={`Go to slide ${index + 1}: ${item.title}`} aria-current={index === active ? 'true' : undefined} onClick={() => go(index)} key={item.id}>
            {showThumbnails && item.image ? <img src={item.image} alt="" /> : <span />}
          </button>
        ))}
      </div>
    </section>
  );
}
