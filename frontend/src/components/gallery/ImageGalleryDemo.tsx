import { ImageGallery } from './ImageGallery';
import type { GalleryImage } from './ImageGallery';

const images: readonly GalleryImage[] = [
  { id: 'aurora', src: '/gallery/aurora.svg', alt: 'Abstract aurora over mountain silhouettes', caption: 'Aurora study' },
  { id: 'sunset', src: '/gallery/sunset.svg', alt: 'Abstract sunset over layered hills', caption: 'Sunset layers' },
  { id: 'coast', src: '/gallery/coast.svg', alt: 'Abstract coastline with turquoise water', caption: 'Coastal study' },
];

export function ImageGalleryDemo() {
  return (
    <section className="component-demo" aria-labelledby="gallery-demo-title">
      <h2 id="gallery-demo-title">Image gallery / lightbox</h2>
      <ImageGallery images={images} ariaLabel="Gradient landscape studies" />
    </section>
  );
}
