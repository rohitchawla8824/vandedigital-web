import SelectedWork from './SelectedWork';
import React, {useEffect,useRef,useState,FormEvent} from 'react';
import {createRoot} from 'react-dom/client';
import data from './data.json';
import './style.css';
import './experience.css';
import ServiceCarousel from './ServiceCarousel';
const phone='917976653204';
const wa=(msg:string)=>`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
const services=[
 ['Social media marketing','Build a brand people remember. Content strategy, reels, creative campaigns and community management.','social'],
 ['Performance marketing','Reach the right audience with Meta and Google Ads, landing pages and lead generation.','trend'],
 ['Content & video production','Make every frame count. Creative direction, short-form video, editing and motion graphics.','play'],
 ['SEO & local discovery','Get discovered through search strategy, technical SEO and Google Business Profile optimisation.','search'],
 ['Website development','Responsive business websites, WordPress, e-commerce and landing pages built around your goals.','code'],
 ['Influencer marketing','Connect with relevant creators and build campaigns that resonate with your audience.','spark']
];
const courses=[{name:'Digital Marketing',tag:'MARKETING',desc:'Explore campaign planning, SEO, paid ads and analytics.',topics:['SEO & local search','Meta & Google Ads','Campaign strategy'],icon:'trend'}, {name:'Social Media & Content',tag:'CREATIVE',desc:'Explore storytelling, content calendars and short-form video.',topics:['Content strategy','Creative storytelling','Reels & reporting'],icon:'play'}, {name:'Website Development',tag:'TECHNOLOGY',desc:'Explore responsive websites and practical web fundamentals.',topics:['HTML, CSS & JavaScript','Responsive design','Website projects'],icon:'code'}];
const faqs=[['What services does Vande Digital offer?','Social media management, SEO, Google Business Profile optimisation, website development, content and video production, influencer marketing and paid advertising.'],['Can you help my business generate leads?','We combine targeted advertising, engaging content and landing pages to attract relevant enquiries and improve campaign performance.'],['Do you offer online and classroom learning?','Yes, Vande Digital offers digital and physical learning formats. Ask our team about the current courses, syllabus, class location, fees and upcoming batches.'],['How much do your marketing packages cost?','Starter begins at ₹25,000, Growth at ₹55,000 and Premium at ₹1,20,000, plus GST per month. Contact us to confirm scope and current pricing.'],['Can you build my business website?','Yes. We develop responsive business websites, WordPress websites, e-commerce stores and landing pages.']];
function Icon({name,size=26}:{name:string,size?:number}){const paths:Record<string,React.ReactNode>={social:<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,trend:<><path d="M3 19V5M3 19h18M6 15l5-5 4 3 6-7M16 6h5v5"/></>,play:<><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/></>,search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,code:<><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/></>,spark:<><path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7z"/></>,arrow:<path d="M5 12h14m-6-6 6 6-6 6"/>,up:<path d="M6 18 18 6M6 6h12v12"/>,check:<path d="m5 12 4 4L19 6"/>,globe:<><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,menu:<path d="M3 6h18M3 12h18M3 18h18"/>,close:<path d="m6 6 12 12M18 6 6 18"/>,pin:<><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/></>};return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]||paths.spark}</svg>}
function Brand(){return <a className="brand" href="#home" aria-label="Vande Digital home"><img src="/mark.svg" alt=""/><span>VANDE<span className="brand-sub">DIGITAL<span className="dot">.</span></span></span></a>}
function SectionTitle({kicker,title,sub}:{kicker:string,title:string,sub?:string}){return <div className="section-title reveal"><div><div className="eyebrow"><span/> {kicker}</div><h2>{title}</h2></div>{sub&&<p>{sub}</p>}</div>}

function ThemeSwitch() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light');

  function toggleTheme() {
    const nextTheme = light ? 'dark' : 'light';
    document.documentElement.dataset.theme = nextTheme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#101112' : '#f8f6ef');
    setLight(!light);
    try { localStorage.setItem('vande-theme', nextTheme); } catch { /* Theme still works in this tab. */ }
  }

  return (
    <button className="theme-switch" type="button" role="switch" aria-label="Light mode" aria-checked={light} onClick={toggleTheme}>
      <span className="theme-thumb">
        {light ? <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
          <circle cx="16" cy="16" r="5.8"/>
          <path d="M16 2.6v3.2m0 20.4v3.2M2.6 16h3.2m20.4 0h3.2M6.5 6.5l2.3 2.3m14.4 14.4 2.3 2.3M6.5 25.5l2.3-2.3M23.2 8.8l2.3-2.3"/>
        </svg> : <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round">
          <path d="M28 17.4A12.1 12.1 0 1 1 15 4a.9.9 0 0 1 .9 1.2 8.8 8.8 0 0 0 10.9 11 .9.9 0 0 1 1.2 1.2Z"/>
        </svg>}
      </span>
    </button>
  );
}

function BrandIntro() {
  const [visible, setVisible] = useState(() =>
    !window.location.hash && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (!visible) return;
    const dismiss = () => setVisible(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Tab') dismiss();
    };
    const timeout = window.setTimeout(dismiss, 2600);
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('keydown', onKey);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="brand-intro">
      <div className="intro-grid" aria-hidden="true" />
      <div className="intro-stage" aria-hidden="true">
        <div className="intro-orbit"/><div className="intro-orbit"/>
        <div className="intro-mark"><img src="/mark.svg" alt="" width="120" height="120"/></div>
        <p className="intro-name">VANDE <strong>DIGITAL</strong></p>
      </div>
      <button type="button" className="intro-skip" onClick={() => setVisible(false)}>Skip intro</button>
    </div>
  );
}


function App(){const[menu,setMenu]=useState(false);const[mode,setMode]=useState('Online');const[interest,setInterest]=useState('Business consultation');const[status,setStatus]=useState('');const[busy,setBusy]=useState(false);const[progress,setProgress]=useState(0);const[active,setActive]=useState(0);const[more,setMore]=useState<string[]>([]);
useEffect(()=>{const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>obs.observe(e));const scroll=()=>setProgress(Math.max(0,Math.min(1,window.scrollY/Math.max(1,document.documentElement.scrollHeight-window.innerHeight))));scroll();window.addEventListener('scroll',scroll,{passive:true});return()=>{obs.disconnect();window.removeEventListener('scroll',scroll)}},[]);

const headerRef = useRef<HTMLElement>(null);
const menuButtonRef = useRef<HTMLButtonElement>(null);

useEffect(() => {
  if (!menu) return;
  const desktop = window.matchMedia('(min-width: 851px)');
  const close = () => setMenu(false);
  const onOutside = (event: PointerEvent) => {
    if (event.target instanceof Node && !headerRef.current?.contains(event.target)) close();
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    close();
    menuButtonRef.current?.focus();
  };
  desktop.addEventListener('change', close);
  document.addEventListener('pointerdown', onOutside);
  document.addEventListener('keydown', onKey);
  return () => {
    desktop.removeEventListener('change', close);
    document.removeEventListener('pointerdown', onOutside);
    document.removeEventListener('keydown', onKey);
  };
}, [menu]);

function enquire(value: string) {
  setInterest(value);
  setStatus('');
  setMenu(false);
  document.getElementById('contact')?.focus({preventScroll:true});
  document.getElementById('contact')?.scrollIntoView({block:'start'});
}

async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setStatus('');const form=e.currentTarget;const fields=Object.fromEntries(new FormData(form));try{const response=await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(fields)});if(!response.ok)throw new Error('Unable to save');setStatus('Your enquiry has been saved. Thank you for getting in touch!');form.reset();setInterest('Business consultation')}catch{setStatus('We could not submit your enquiry. Please contact us directly on WhatsApp or try again.')}finally{setBusy(false)}}
const steps=[['Discover','We listen first. Understand your business, audience and goals.'],['Strategise','Define a clear creative and channel strategy around your objectives.'],['Execute','Bring the plan to life with campaigns, content and technology.'],['Optimise','Review performance, learn from the data and improve.']];
return <><BrandIntro/><div className="progress" style={{width:`${progress*100}%`}}/><header ref={headerRef}><div className="nav wrap"><Brand/><button ref={menuButtonRef} type="button" className="mobile-toggle" aria-controls="primary-navigation" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}><Icon name={menu?'close':'menu'}/></button><nav id="primary-navigation" className={menu?'open':''} aria-label="Main navigation">{[['Services','services'],['Our work','work'],['Academy','academy'],['Packages','pricing'],['About','about']].map(([a,b])=><a key={b} href={'#'+b} onClick={()=>setMenu(false)}>{a}{b==='academy'&&<small className="nav-new">LEARN</small>}</a>)}<a className="mobile-contact" href="#contact" onClick={()=>setMenu(false)}>Let’s talk</a></nav><button className="button gold nav-cta" onClick={()=>enquire('Business consultation')}>Let's talk <Icon name="up" size={16}/></button><ThemeSwitch/></div></header>
<main id="home"><section className="hero"><div className="hero-grid"/><div className="wrap hero-layout"><div className="hero-copy"><div className="eyebrow hero-tag"><span/> DIGITAL MARKETING AGENCY IN JODHPUR</div><h1>Creative that moves.<br/><em>Marketing that converts.</em></h1><p>Video production, paid media and web design for brands that want more enquiries, bookings and sales.</p><div className="hero-actions"><button className="button gold" onClick={()=>enquire('Growth audit')}>Get a growth audit <Icon name="up" size={19}/></button><a className="button outline" href="#work">Explore our work <Icon name="arrow" size={19}/></a></div></div><div className="hero-art" aria-hidden="true"><div className="art-grid"/><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="core"><svg viewBox="0 0 280 280"><defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff3a5"/><stop offset=".48" stopColor="#facc2e"/><stop offset="1" stopColor="#a86b04"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><path d="M45 54H98L143 188 190 54H240L160 237H125Z" fill="url(#gold)"/><path d="m190 54 50 0-21 42z" fill="#fff4b4"/><path d="M45 54H98L143 188 190 54" fill="none" stroke="#fff2b1" strokeWidth="1.5" filter="url(#glow)"/></svg></div><div className="hero-signal"/><div className="float-card float-a"><Icon name="trend"/><div><small>STRATEGY</small><strong>Growth by design.</strong></div></div><div className="float-card float-b"><Icon name="play"/><div><small>CREATIVE</small><strong>Content that connects.</strong></div></div><div className="float-card float-c"><Icon name="code"/><div><small>TECHNOLOGY</small><strong>Built to perform.</strong></div></div></div></div><div className="wrap hero-bottom"><a href="#work">See selected projects</a></div></section>
<section className="brands"><div className="wrap brands-inner"><p>BRANDS WE'VE<br/><strong>WORKED WITH</strong></p><div className="brand-overflow" tabIndex={0} role="region" aria-label="Client logos"><div className="logo-track">{[...data.logos,...data.logos].map((l,i)=><div className="client-logo" key={i} aria-hidden={i>=data.logos.length}><img src={l.url} alt={l.name} loading="lazy" decoding="async" onLoad={event=>event.currentTarget.classList.add('loaded')}/><span aria-hidden="true">{l.name}</span></div>)}</div></div></div></section>
<section id="services" className="section wrap"><SectionTitle kicker="01 / WHAT WE DO" title="Good strategy. Great execution." sub="From the first scroll to the final conversion, we connect the creative and technical pieces of your digital presence."/><div className="service-grid">{services.map(([name,desc,icon],i)=><article className="service-card reveal" key={name}><div className="service-top"><span className="service-icon" data-icon={icon}><Icon name={icon} size={30}/></span><span className="card-index">0{i+1} / 06</span></div><h3>{name}</h3><p>{desc}</p><button className="text-button" onClick={()=>enquire(name)}>Explore service <Icon name="up" size={18}/></button></article>)}</div></section>
<SelectedWork/><section id="industries" className="section work"><div className="wrap"><SectionTitle kicker="02 / OUR WORLD" title="Different industries. One ambition." sub="We create digital solutions around the needs of businesses, creators and organisations across industries."/><div className="work-grid">{data.industries.map((item,i)=><article className="work-card reveal" key={item.name} style={{'--hue':`${32+i*17}`} as React.CSSProperties}><img src={item.url} alt="" loading="lazy" onError={e=>e.currentTarget.style.display='none'}/><div className="work-shade"/><div className="work-inner"><span>SECTOR / 0{i+1}</span><h3>{item.name}</h3><button aria-label={`Enquire about ${item.name}`} onClick={()=>enquire(item.name)}><Icon name="up"/></button></div></article>)}</div><a className="button outline" href="https://vandedigital.com/our-work/" target="_blank" rel="noreferrer">View full portfolio <Icon name="up" size={18}/></a></div></section>
<section id="academy" className="section academy"><div className="wrap"><div className="academy-top reveal"><div><div className="eyebrow"><span/> 03 / VANDE DIGITAL ACADEMY</div><h2>Learn digital.<br/><em>Build your future.</em></h2><p>Explore skill-based learning for the digital world. Choose online learning or enquire about in-person classes.</p><div className="switch" role="group" aria-label="Learning mode">{['Online','Classroom'].map(m=><button key={m} aria-pressed={mode===m} className={mode===m?'selected':''} onClick={()=>setMode(m)}>{m==='Online'?<Icon name="globe" size={18}/>:<Icon name="pin" size={18}/>} {m==='Online'?'Online learning':'Classroom learning'}</button>)}</div></div><div className="academy-visual"><div className="academy-orb"/><div className="academy-symbol"><Icon name={mode==='Online'?'globe':'pin'} size={94}/></div><div className="academy-visual-text"><span>LEARNING MODE / {mode==='Online'?'01':'02'}</span><strong>{mode==='Online'?'Learn from anywhere.':'Learn in person.'}</strong><p>{mode==='Online'?'Ask about digital course access and format.':'Ask about classroom location and batch availability.'}</p></div></div></div><div className="catalog-note">Illustrative learning tracks · Confirm available courses, fees and dates with the team.</div><div className="course-grid">{courses.map((c,i)=><article className="course-card reveal" key={c.name}><div className="course-icon"><Icon name={c.icon} size={32}/><span>0{i+1} / {c.tag}</span></div><h3>{c.name}</h3><p>{c.desc}</p><div className="chips">{c.topics.map(t=><span key={t}>{t}</span>)}</div><button className="button course-btn" onClick={()=>enquire(`${c.name} — ${mode} learning`)}>Enquire about course <Icon name="up" size={18}/></button></article>)}</div></div></section>
<section id="pricing" className="section wrap"><SectionTitle kicker="04 / INVEST IN GROWTH" title="Pick your pace." sub="Monthly marketing packages for different stages of business growth. All prices are starting prices, plus GST."/><div className="pricing-grid">{data.plans.map((p,i)=><article key={p.name} className={'price-card reveal '+(i===2?'featured':'')}><div className="plan-label">{i===2?'COMPREHENSIVE':'PLAN / 0'+(i+1)}</div><h3>{p.name}</h3><p>{p.desc}</p><div className="price">₹{p.price}<small> / month</small></div><span className="muted">Starting from · + GST</span><button className={'button '+(i===2?'gold':'outline')} onClick={()=>enquire(`${p.name} marketing package`)}>Choose {p.name} <Icon name="up" size={17}/></button><ul>{(more.includes(p.name)?p.features:p.features.slice(0,6)).map(f=><li key={f}><Icon name="check" size={17}/>{f}</li>)}</ul><button className="text-button" aria-expanded={more.includes(p.name)} onClick={()=>setMore(old=>old.includes(p.name)?old.filter(n=>n!==p.name):[...old,p.name])}>{more.includes(p.name)?'Show less':'See full deliverables'} {more.includes(p.name)?'−':'+'}</button></article>)}</div><p className="small-note">Confirm final deliverables, advertising budget and any additional production costs with our team.</p></section>
<ServiceCarousel Icon={Icon}/>
<section id="about" className="section process"><div className="wrap"><SectionTitle kicker="05 / HOW WE WORK" title="Built around your goals." sub="A clear, collaborative process from the first conversation to ongoing optimisation."/><div className="process-grid"><div className="step-list" role="group" aria-label="Process steps">{steps.map(([t],i)=><button key={t} className={active===i?'step active':'step'} onClick={()=>setActive(i)} aria-pressed={active===i}><span>0{i+1}</span>{t}<Icon name="up" size={20}/></button>)}</div><div className="step-display" key={active}><span className="giant-num">0{active+1}</span><div><span className="eyebrow">THE VANDE APPROACH</span><h3>{steps[active][0]}.</h3><p>{steps[active][1]}</p><button className="text-button" onClick={()=>enquire('Business consultation')}>Start a conversation <Icon name="arrow" size={18}/></button></div></div></div></div></section>
<section className="section wrap"><SectionTitle kicker="06 / CLIENT VOICES" title="Good work builds trust." sub="Feedback featured on Vande Digital's existing website."/><div className="reviews">{data.reviews.map(r=><article className="review reveal" key={r.name}><span className="quote">“</span><p>{r.quote}</p><div><strong>{r.name}</strong><small>{r.role}</small></div></article>)}</div></section>
<section className="section faq wrap"><SectionTitle kicker="07 / FAQ" title="Good questions."/><div>{faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>
<section id="contact" className="section contact" tabIndex={-1}><div className="wrap contact-grid"><div className="contact-copy"><div className="eyebrow"><span/> 08 / LET'S BUILD SOMETHING</div><h2>Ready for<br/>what's <em>next?</em></h2><p>Whether you're growing a business or exploring a new skill, we'd love to hear from you.</p><a href="mailto:contact@vandedigital.com">contact@vandedigital.com <Icon name="up" size={17}/></a><a href="tel:+917976653204">+91 79766 53204 <Icon name="up" size={17}/></a><address>24, Pal Link Road, Kamla Nehru Nagar, Jodhpur, Rajasthan 342008</address><small>Mon – Sat · 10 AM – 7 PM IST</small></div><form onSubmit={submit} className="contact-form"><h3>Tell us what you need.</h3><label>Full name<input name="name" autoComplete="name" required maxLength={100} placeholder="Your name"/></label><div className="form-row"><label>Email<input type="email" autoComplete="email" name="email" required maxLength={160} placeholder="you@example.com"/></label><label>Phone<input type="tel" autoComplete="tel" name="phone" required maxLength={25} placeholder="+91" pattern={String.raw`[+0-9 \(\)\-]{7,25}`}/></label></div><label>I'm interested in<input name="interest" required maxLength={180} value={interest} onChange={e=>setInterest(e.target.value)}/></label><label>Message<textarea name="message" required maxLength={2000} rows={4} placeholder="Tell us a little about your goals…"/></label><label className="consent"><input type="checkbox" name="consent" value="yes" required/> I agree to be contacted about my enquiry.</label><button className="button gold" disabled={busy} type="submit">{busy?'Submitting…':'Send enquiry'} <Icon name="up" size={18}/></button><a href={wa(`Hello Vande Digital, I'm interested in ${interest}.`)} target="_blank" rel="noreferrer" className="text-button">Prefer WhatsApp? <Icon name="arrow" size={17}/></a><p className="form-status" role="status">{status}</p></form></div></section></main>
<footer><div className="wrap"><div className="footer-main"><div><Brand/><p>Strategy, creativity and technology for ambitious businesses and learners.</p></div><div><h4>Explore</h4><a href="#services">Services</a><a href="#work">Our work</a><a href="#academy">Academy</a><a href="#pricing">Packages</a></div><div><h4>Connect</h4><a href="https://www.instagram.com/vandedigital" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/people/Vande-Digital/61557748091454/" target="_blank" rel="noreferrer">Facebook ↗</a><a href={wa('Hello Vande Digital')} target="_blank" rel="noreferrer">WhatsApp ↗</a></div><div><h4>Legal</h4><a href="https://vandedigital.com/privacy-policy/">Privacy policy</a><a href="https://vandedigital.com/terms-and-conditions/">Terms & conditions</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Vande Digital.</span><a href="#home">BACK TO TOP ↑</a><span>BUILT FOR WHAT'S NEXT.</span></div></div></footer><a className="whatsapp" href={wa('Hello Vande Digital, I would like to know more.')} aria-label="Contact us on WhatsApp" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" width="26" height="26"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L4 20.2l1.1-4A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M9 7c-2 1-1 4 1 6s5 3 6 1l-3-2-1 1c-2-1-3-2-3-3l1-1z"/></svg></a></>}
createRoot(document.getElementById('root')!).render(<App/>);
