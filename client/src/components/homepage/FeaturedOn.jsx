import { Aperture, Instagram, RadioTower, TvMinimal } from 'lucide-react';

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
    {outlets.map(({ name, icon: Icon, image, accent, demo }) => {
      const label = demo ? `${name} (demo logo)` : name;

      return (
        <li key={name} className="flex h-16 min-w-40 shrink-0 items-center justify-center rounded-xl border border-gold-main/20 bg-obsidian/80 px-5 text-gold-bright">
          {image ? (
            <img src={image} alt={label} loading="lazy" className="h-9 max-w-32 object-contain" />
          ) : (
            <Icon size={36} role="img" aria-label={label} className={accent} />
          )}
        </li>
      );
    })}
  </ul>
);

const FeaturedOn = () => {
  const hasMultipleOutlets = outlets.length > 1;

  return (
    <section aria-labelledby="featured-on-heading" className="relative z-10 mx-auto mb-10 max-w-6xl px-6 text-center md:mb-12">
      <div className="border-y border-gold-main/20 py-8">
        <h2 id="featured-on-heading" className="mb-5 font-['Cinzel'] text-xl font-bold tracking-widest text-gold-bright md:text-2xl">
          Featured On
        </h2>

        <div
          role="group"
          aria-label={hasMultipleOutlets ? 'Featured logos (focus to pause scrolling)' : 'Featured logos'}
          tabIndex={hasMultipleOutlets ? 0 : undefined}
          className="featured-on-marquee overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-main"
        >
          <div className={hasMultipleOutlets ? 'featured-on-track flex w-max min-w-[200%] motion-reduce:w-full motion-reduce:min-w-0' : ''}>
            <LogoList />
            {hasMultipleOutlets && <LogoList duplicate />}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FeaturedOn;
