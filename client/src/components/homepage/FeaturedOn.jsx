import { useState } from 'react';
import { Aperture, Instagram, Pause, Play, RadioTower, TvMinimal } from 'lucide-react';

const outlets = [
  { name: 'Instagram', icon: Instagram },
  { name: 'Moonbeam 24', icon: TvMinimal, accent: 'text-sky-300', demo: true },
  { name: 'Celestial Lens', icon: Aperture, accent: 'text-violet-300', demo: true },
  { name: 'Starwave TV', icon: RadioTower, accent: 'text-emerald-300', demo: true },
];

const LogoList = ({ duplicate = false }) => (
  <ul
    aria-hidden={duplicate || undefined}
    className={`flex flex-1 items-center justify-around gap-6 px-3 motion-reduce:flex-wrap ${duplicate ? 'motion-reduce:hidden' : ''}`}
  >
    {outlets.map(({ name, icon: Icon, image, accent, demo }) => (
      <li key={name} className="flex h-16 min-w-40 shrink-0 items-center justify-center gap-3 rounded-xl border border-gold-main/20 bg-obsidian/80 px-5 text-gold-bright">
        {image ? (
          <img src={image} alt={name} loading="lazy" className="h-9 max-w-32 object-contain" />
        ) : (
          <>
            <Icon size={26} aria-hidden="true" className={accent} />
            <span className="flex flex-col items-start font-semibold">
              {name}
              {demo && <span className="text-[10px] tracking-widest text-gold-bright/70 uppercase">Demo</span>}
            </span>
          </>
        )}
      </li>
    ))}
  </ul>
);

const FeaturedOn = () => {
  const [isPaused, setIsPaused] = useState(false);
  const hasMultipleOutlets = outlets.length > 1;

  return (
    <section aria-labelledby="featured-on-heading" className="relative z-10 mx-auto mb-16 max-w-6xl px-6 text-center md:mb-20">
      <div className="border-y border-gold-main/20 py-8">
        <h2 id="featured-on-heading" className="mb-5 font-['Cinzel'] text-xl font-bold tracking-widest text-gold-bright md:text-2xl">
          Featured On
        </h2>

        <div className="overflow-hidden">
          <div
            data-paused={isPaused}
            className={hasMultipleOutlets ? 'featured-on-track flex w-max min-w-[200%] motion-reduce:w-full motion-reduce:min-w-0' : ''}
          >
            <LogoList />
            {hasMultipleOutlets && <LogoList duplicate />}
          </div>
        </div>

        {hasMultipleOutlets && (
          <button
            type="button"
            aria-label={isPaused ? 'Play featured logos' : 'Pause featured logos'}
            onClick={() => setIsPaused((paused) => !paused)}
            className="mx-auto mt-4 flex items-center gap-2 rounded-full px-3 py-2 text-sm text-gold-bright/80 hover:bg-gold-main/10 motion-reduce:hidden"
          >
            {isPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            {isPaused ? 'Play' : 'Pause'}
          </button>
        )}
      </div>
    </section>
  );
};

export default FeaturedOn;
