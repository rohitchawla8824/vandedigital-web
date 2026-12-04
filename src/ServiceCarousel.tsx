import { useEffect, useRef, useState } from 'react';
import type { ComponentType, KeyboardEvent } from 'react';
import './service-carousel.css';

const slides = [
  {
    name: 'WordPress Web Solutions',
    description: 'Build a fast, responsive website that makes it easy for visitors to enquire, book or buy.',
    deliverables: ['Business websites', 'E-commerce builds', 'Speed optimisation'],
    icon: 'code',
    slug: 'web-development',
  },
  {
    name: 'Social Media Management',
    description: 'Keep your channels active with a clear content strategy, original creative and day-to-day community management.',
    deliverables: ['Content calendars', 'Reels and carousels', 'Community management'],
    icon: 'social',
    slug: 'social-media-2',
  },
  {
    name: 'Google Business Profile Management',
    description: 'Help nearby customers find your business on Google Search and Maps, with accurate information, local updates and a plan for managing reviews.',
    deliverables: ['Profile optimisation', 'Local posts', 'Review monitoring'],
    icon: 'pin',
    slug: 'google-business-profile',
  },
  {
    name: 'Content & Video Production',
    description: 'Turn campaign ideas into short-form video and creative assets, from scripting and production through to the final edit.',
    deliverables: ['Creative direction', 'Video production', 'Editing and motion graphics'],
    icon: 'play',
    slug: 'content-video',
  },
  {
    name: 'Search Engine Optimisation',
    description: 'Help customers discover you in organic search by improving your website’s technical foundations and publishing content that answers their questions.',
    deliverables: ['Technical SEO audits', 'Keyword research', 'On-page optimisation'],
    icon: 'search',
    slug: 'seo-page',
  },
];

const slideDuration = 5000;
const wrap = (index: number) => (index + slides.length) % slides.length;

type CarouselProps = {
  Icon: ComponentType<{ name: string; size?: number }>;
};

export default function ServiceCarousel({ Icon }: CarouselProps) {
  const frame = useRef<HTMLDivElement>(null);
  const selectors = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const [interacted, setInteracted] = useState(false);
  const running = !reducedMotion && inView && pageVisible && !interacted;

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.2);
      if (!entry.isIntersecting) setInteracted(false);
    }, { threshold: [0, 0.2] });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => setReducedMotion(motion.matches);
    const onVisibilityChange = () => setPageVisible(!document.hidden);
    motion.addEventListener('change', onMotionChange);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      motion.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive(wrap(active + 1)), slideDuration);
    return () => window.clearTimeout(timer);
  }, [active, running]);

  function selectSlide(index: number) {
    setInteracted(true);
    setActive(wrap(index));
  }

  function handleSelectorKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const destination = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: slides.length - 1 }[event.key];
    if (destination === undefined) return;
    const next = wrap(destination);
    event.preventDefault();
    selectSlide(next);
    selectors.current[next]?.focus();
  }

  return (
    <section id="service-packages" className="section wrap service-showcase" aria-roledescription="carousel" aria-labelledby="service-packages-title">
      <div className="showcase-heading">
        <h2 id="service-packages-title">Find the right service.</h2>
        <p>Explore what each service includes and compare its packages.</p>
      </div>
      <div
        className="showcase-frame"
        ref={frame}
        onFocusCapture={() => setInteracted(true)}
        onClickCapture={() => setInteracted(true)}
      >
        <div className="showcase-controls">
          <div className="carousel-selectors" role="group" aria-label="Choose a service slide">
            {slides.map((slide, index) => (
              <button
                type="button"
                className="carousel-control carousel-selector"
                key={slide.slug}
                ref={element => { selectors.current[index] = element; }}
                aria-label={`Slide ${index + 1}: ${slide.name}`}
                aria-current={index === active ? 'true' : undefined}
                aria-controls={`service-slide-${slide.slug}`}
                onClick={() => selectSlide(index)}
                onKeyDown={event => handleSelectorKeys(event, index)}
              >
                {String(index + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
          <div className="carousel-links" role="group" aria-label="Previous and next service">
            <button type="button" className="carousel-control" aria-label="Previous service" onClick={() => selectSlide(active - 1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m14.5 5-7 7 7 7"/></svg>
            </button>
            <button type="button" className="carousel-control" aria-label="Next service" onClick={() => selectSlide(active + 1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m9.5 5 7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        <div className="showcase-slides" aria-live={running ? 'off' : 'polite'} aria-atomic="false">
          {slides.map((slide, index) => (
            <article
              key={slide.slug}
              id={`service-slide-${slide.slug}`}
              className="showcase-slide"
              data-active={index === active}
              aria-hidden={index !== active}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              role="group"
            >
              <div className="showcase-copy">
                <h3>{slide.name}</h3>
                <p>{slide.description}</p>
                <a className="button gold showcase-link" href={`https://vandedigital.com/${slide.slug}/`} tabIndex={index === active ? undefined : -1}>Explore all packages &amp; deliverables</a>
              </div>
              <div className="showcase-details">
                <span className="service-icon showcase-icon" data-icon={slide.icon}><Icon name={slide.icon} size={34}/></span>
                <ul aria-label="Service deliverables">
                  {slide.deliverables.map(deliverable => <li key={deliverable}><Icon name="check" size={17}/>{deliverable}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="carousel-progress" aria-hidden="true">
          <span key={active} data-running={running} style={{ animationDuration: `${slideDuration}ms` }}/>
        </div>
      </div>
    </section>
  );
}
