import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ancientWisdomBanner from '../../assets/hero-ancient-wisdom.jpg';

const slides = [
  {
    image: ancientWisdomBanner,
    alt: 'Explore Vastu, Tarot, Numerology, Astrology, Healing, and Spirituality with Oracle Horizon.',
    width: 1672,
    height: 941,
    courseLink: true,
  },
];

const Hero = () => {
  const slider = useRef(null);
  const hasMultipleSlides = slides.length > 1;

  const moveSlide = (direction) => {
    const track = slider.current;
    const current = Math.round(track.scrollLeft / track.clientWidth);
    const next = (current + direction + slides.length) % slides.length;
    track.scrollTo({ left: next * track.clientWidth });
  };

  return (
    <section aria-labelledby="hero-heading" className="relative z-10 mx-auto max-w-7xl px-3 pt-24 pb-12 sm:px-6 md:pt-28 md:pb-16">
      <h1 id="hero-heading" className="sr-only">
        Ancient Wisdom. Practical Learning. A Better Understanding of Life.
      </h1>

      <div ref={slider} className="flex snap-x snap-mandatory overflow-x-auto rounded-xl border border-gold-main/20 motion-safe:scroll-smooth">
        {slides.map(({ image, alt, width, height, courseLink }, index) => (
          <div key={image} className="relative w-full shrink-0 snap-start">
            <img
              src={image}
              alt={alt}
              width={width}
              height={height}
              fetchPriority={index === 0 ? 'high' : undefined}
              className="block h-auto w-full"
            />
            {courseLink && (
              <a
                href="#courses"
                aria-label="Explore our courses"
                className="absolute top-[67%] left-[6.2%] h-[7.2%] min-h-6 w-[22.6%] -translate-y-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
              />
            )}
          </div>
        ))}
      </div>

      {hasMultipleSlides && (
        <div className="mt-4 flex justify-center gap-3 text-gold-bright">
          <button type="button" onClick={() => moveSlide(-1)} aria-label="Previous slide" className="rounded-full border border-gold-main/30 p-2">
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <button type="button" onClick={() => moveSlide(1)} aria-label="Next slide" className="rounded-full border border-gold-main/30 p-2">
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </div>
      )}
    </section>
  );
};

export default Hero;
