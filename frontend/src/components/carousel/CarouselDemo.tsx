import { Carousel } from './Carousel';

const slides = [
  { id: 'aurora', image: '/gallery/aurora.svg', alt: 'Abstract aurora landscape', title: 'Explore the aurora', description: 'Swipe, use the arrow keys, or select a thumbnail.' },
  { id: 'coast', image: '/gallery/coast.svg', alt: 'Abstract coastal landscape', title: 'Coastal clarity', description: 'The slideshow pauses while hovered or focused.' },
  { id: 'sunset', image: '/gallery/sunset.svg', alt: 'Abstract sunset landscape', title: 'A warmer horizon', description: 'Controls remain usable without autoplay.' },
];

export function CarouselDemo() {
  return <section className="component-demo component-demo-wide" aria-labelledby="carousel-demo-title"><h2 id="carousel-demo-title">Carousel and slideshow</h2><Carousel slides={slides} autoPlay interval={6000} /></section>;
}
