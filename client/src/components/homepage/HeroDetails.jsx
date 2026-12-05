import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle, Clock, Globe, GraduationCap, Star } from 'lucide-react';

const deadline = new Date('2026-12-31T23:59:59').getTime();

const getTimeLeft = () => {
  const seconds = Math.max(0, Math.floor((deadline - Date.now()) / 1000));

  return [
    { label: 'Days', value: Math.floor(seconds / 86400) },
    { label: 'Hours', value: Math.floor(seconds / 3600) % 24 },
    { label: 'Mins', value: Math.floor(seconds / 60) % 60 },
    { label: 'Secs', value: seconds % 60 },
  ];
};

const stats = [
  { icon: GraduationCap, value: '10,000+', label: 'Alumni' },
  { icon: Clock, value: '200+', label: 'Course Hours' },
  { icon: CheckCircle, value: '98%', label: 'Success Rate' },
  { icon: Globe, value: '50+', label: 'Countries' },
];

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    if (Date.now() >= deadline) return;

    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
      if (Date.now() >= deadline) clearInterval(timer);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div aria-label="Countdown" role="timer" className="mb-16 grid w-full max-w-sm grid-cols-4 gap-3 px-2 md:max-w-md md:gap-6">
      {timeLeft.map(({ label, value }) => (
        <div key={label} className="flex flex-col items-center">
          <div className="glass-study-panel flex aspect-square w-full items-center justify-center rounded-xl border-gold-main/20 shadow-lg">
            <span className="font-['Cinzel'] text-xl font-bold text-gold-bright md:text-3xl">
              {String(value).padStart(2, '0')}
            </span>
          </div>
          <span className="mt-2 font-['Cinzel'] text-[8px] font-bold tracking-widest text-gold-main/60 uppercase md:text-[10px]">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
};

const HeroDetails = () => (
  <section aria-label="Enrollment and student outcomes" className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pb-20 text-center md:pb-24">
    <Countdown />

    <div className="mb-12 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
      <a href="#courses" className="group flex items-center justify-center gap-3 rounded-sm bg-gold-main px-8 py-4 font-['Cinzel'] text-[10px] font-black tracking-[0.2em] text-black shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all hover:bg-gold-bright hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]">
        ENROLL NOW <ArrowRight aria-hidden="true" size={14} className="transition-transform group-hover:translate-x-1" />
      </a>
      <a href="#curriculum" className="flex items-center justify-center gap-3 rounded-sm border border-gold-main/40 bg-transparent px-8 py-4 font-['Cinzel'] text-[10px] font-black tracking-[0.2em] text-gold-main backdrop-blur-md transition-all hover:border-gold-main hover:bg-gold-main/5">
        <BookOpen aria-hidden="true" size={14} /> VIEW CURRICULUM
      </a>
    </div>

    <div className="mb-16 flex flex-col items-center gap-4 md:mb-24">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <div aria-hidden="true" className="flex items-center -space-x-3">
          {[1, 2, 3, 4].map((avatar) => (
            <div key={avatar} className="size-10 overflow-hidden rounded-full border-2 border-obsidian bg-gold-main/20">
              <img src={`https://i.pravatar.cc/150?u=${avatar}`} alt="" loading="lazy" className="size-full object-cover opacity-80 grayscale transition-all hover:grayscale-0" />
            </div>
          ))}
          <span className="flex size-10 items-center justify-center rounded-full border-2 border-obsidian bg-gold-main font-['Cinzel'] text-[10px] font-bold text-black">
            10K+
          </span>
        </div>
        <p className="font-['Cormorant_Garamond'] text-sm text-white/70 italic md:text-base">
          Join <span className="font-bold text-gold-main">10,000+</span> seekers worldwide
        </p>
      </div>

      <div className="flex items-center gap-2">
        <div aria-hidden="true" className="flex gap-1">
          {[1, 2, 3, 4, 5].map((rating) => (
            <Star key={rating} size={14} className={rating <= 4 ? 'fill-current text-gold-main' : 'text-gold-main/30'} />
          ))}
        </div>
        <span className="text-xs font-bold tracking-widest text-gold-main/80">4.5/5 STUDENT RATING</span>
      </div>
    </div>

    <dl className="grid w-full grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
      {stats.map(({ icon: Icon, value, label }) => (
        <div key={label} className="glass-study-panel group flex flex-col items-center rounded-2xl p-5 transition-all duration-500 hover:border-gold-main/50 sm:p-8">
          <Icon aria-hidden="true" size={20} className="mb-4 text-gold-main/40 transition-all duration-500 group-hover:scale-110 group-hover:text-gold-main" />
          <dt className="order-last text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase group-hover:text-gold-main/60">{label}</dt>
          <dd className="mb-1 font-['Cinzel'] text-2xl font-bold text-gold-bright">{value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default HeroDetails;
