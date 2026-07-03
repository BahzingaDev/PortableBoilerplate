import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface GalleryImage {
  id: string;
  src: string;
  thumbnailSrc?: string;
  alt: string;
  caption?: string;
}

interface ImageGalleryProps {
  images: readonly GalleryImage[];
  ariaLabel?: string;
  columns?: 2 | 3 | 4;
}

export function ImageGallery({
  images,
  ariaLabel = 'Image gallery',
  columns = 3,
}: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const lightboxOpen = activeIndex !== null;
  const activeImage = activeIndex === null ? null : images[activeIndex];

  useEffect(() => {
    if (!lightboxOpen) return undefined;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setActiveIndex(null);
      else if (event.key === 'ArrowLeft') setActiveIndex((index) => index === null ? 0 : (index - 1 + images.length) % images.length);
      else if (event.key === 'ArrowRight') setActiveIndex((index) => index === null ? 0 : (index + 1) % images.length);
      else if (event.key === 'Tab' && lightboxRef.current) {
        const controls = Array.from(lightboxRef.current.querySelectorAll<HTMLButtonElement>('button:not([disabled])'));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [images.length, lightboxOpen]);

  return (
    <>
      <div className={`image-gallery image-gallery-${columns}`} role="group" aria-label={ariaLabel}>
        {images.map((image, index) => (
          <button className="gallery-thumbnail" key={image.id} type="button" aria-label={`Open image: ${image.alt}`} onClick={() => setActiveIndex(index)}>
            <img src={image.thumbnailSrc ?? image.src} alt={image.alt} loading="lazy" />
            {image.caption && <span>{image.caption}</span>}
          </button>
        ))}
      </div>

      {activeImage && activeIndex !== null && createPortal(
        <div className="lightbox" ref={lightboxRef} role="dialog" aria-modal="true" aria-label={`${ariaLabel}: ${activeImage.alt}`} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}>
          <button className="lightbox-close" ref={closeRef} type="button" aria-label="Close image viewer" onClick={() => setActiveIndex(null)}>×</button>
          {images.length > 1 && (
            <>
              <button className="lightbox-navigation lightbox-previous" type="button" aria-label="Previous image" onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}>‹</button>
              <button className="lightbox-navigation lightbox-next" type="button" aria-label="Next image" onClick={() => setActiveIndex((activeIndex + 1) % images.length)}>›</button>
            </>
          )}
          <figure className="lightbox-figure">
            <img src={activeImage.src} alt={activeImage.alt} />
            <figcaption>
              <span>{activeImage.caption ?? activeImage.alt}</span>
              <small>{activeIndex + 1} of {images.length}</small>
            </figcaption>
          </figure>
        </div>,
        document.body,
      )}
    </>
  );
}
