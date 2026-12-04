import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import './selected-work.css';

const portfolioUrl = 'https://vandedigital.com/our-work/#web7-case-studies';
const projects = [
  {
    id: 'spotlyte',
    name: 'Spotlyte Trips',
    category: 'Travel',
    headline: 'Travel stories built for social.',
    description: 'Vande Digital developed a video-led content approach to showcase travel experiences and reach new audiences on social platforms.',
    work: ['Content strategy', 'Travel video', 'Social storytelling'],
    alt: 'Deer in a meadow beneath a mountain, from Spotlyte’s travel site',
    photoSource: 'https://stage.spotlyte.live/private-trips',
  },
  {
    id: 'navshe',
    name: 'Navshe',
    category: 'Fashion',
    headline: 'Helping local shoppers discover Navshe.',
    description: 'Vande Digital combined fashion content, local search optimisation and promotional campaigns to help Navshe reach shoppers in Jodhpur.',
    work: ['Fashion content', 'Local search', 'Promotional campaigns'],
    alt: 'A model wearing a red floral saree from Navshe’s collection',
    photoSource: 'https://navshejodhpur.com/',
  },
  {
    id: 'binge-watch',
    name: 'The Binge Watch',
    category: 'Entertainment',
    headline: 'Bringing the private cinema experience to life.',
    description: 'Vande Digital created promotional videos and campaigns that showcased the private cinema and encouraged enquiries and bookings.',
    work: ['Promotional video', 'Digital campaigns', 'Booking enquiries'],
    alt: 'A private theatre room decorated for a birthday at The Binge Watch',
    photoSource: 'https://www.thebingewatch.in/',
  },
];

export default function SelectedWork() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const destinations: Record<string, number> = {
      ArrowLeft: (index - 1 + projects.length) % projects.length,
      ArrowRight: (index + 1) % projects.length,
      Home: 0,
      End: projects.length - 1,
    };
    const next = destinations[event.key];
    if (typeof next !== 'number') return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="work" className="section wrap selected-work" aria-labelledby="selected-work-title">
      <div className="work-showcase-heading">
        <div>
          <p className="eyebrow"><span/> CLIENT PROJECTS</p>
          <h2 id="selected-work-title">Selected work.</h2>
        </div>
        <a className="button outline" href={portfolioUrl}>Explore the portfolio</a>
      </div>
      <div className="work-showcase">
        <div className="work-project-tabs" role="tablist" aria-label="Client projects">
          {projects.map((project, index) => (
            <button
              key={project.id}
              ref={element => { tabRefs.current[index] = element; }}
              className="work-project-tab"
              id={`work-tab-${project.id}`}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls={`work-panel-${project.id}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={event => navigate(event, index)}
            >
              <span>{project.category}</span>
              <strong>{project.name}</strong>
            </button>
          ))}
        </div>
        <div className="work-project-panels">
          {projects.map((project, index) => (
            <article
              key={project.id}
              id={`work-panel-${project.id}`}
              className="work-project-panel"
              data-project={project.id}
              role="tabpanel"
              aria-labelledby={`work-tab-${project.id}`}
              data-active={index === active}
              aria-hidden={index !== active}
              tabIndex={index === active ? 0 : -1}
            >
              <figure className="work-project-visual">
                <div className="work-project-image">
                  <span className="work-image-fallback" aria-hidden="true">{project.name}</span>
                  <img
                    src={`/work/${project.id}.jpg`}
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                    onLoad={event => event.currentTarget.classList.add('is-loaded')}
                  />
                  <span className="work-project-mark" aria-hidden="true">
                    <img src={`/work/${project.id}-logo.jpg`} alt="" loading="lazy" decoding="async"/>
                  </span>
                </div>
                <figcaption><a href={project.photoSource} tabIndex={index === active ? undefined : -1}>Photo from {project.name}</a></figcaption>
              </figure>
              <div className="work-project-story">
                <p className="work-project-client">{project.name}</p>
                <h3>{project.headline}</h3>
                <p className="work-project-description">{project.description}</p>
                <ul aria-label="Project scope">
                  {project.work.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
