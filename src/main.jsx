import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const mediaRoot = '/manus-storage/public/async-images/fOfdfc7aNOgBLqkZWqFedm';

const looks = [
  {
    index: '01',
    code: 'ZN-ARC / 001',
    name: 'Vector Shell',
    detail: 'Modular outerwear / charcoal',
    image: `${mediaRoot}/image-2.webp`,
    tint: 'cobalt',
  },
  {
    index: '02',
    code: 'ZN-ARC / 014',
    name: 'Second Skin',
    detail: 'Cropped knit / ice white',
    image: `${mediaRoot}/image-3.webp`,
    tint: 'ice',
  },
  {
    index: '03',
    code: 'ZN-ARC / 029',
    name: 'Wide Orbit',
    detail: 'Utility trouser / optic white',
    image: `${mediaRoot}/image-4.webp`,
    tint: 'slate',
  },
];

function App() {
  const heroRef = useRef(null);
  const [activeLook, setActiveLook] = useState('01');

  useEffect(() => {
    const onMove = (event) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroRef.current.style.setProperty('--mx', `${x * 18}px`);
      heroRef.current.style.setProperty('--my', `${y * 12}px`);
      heroRef.current.style.setProperty('--rx', `${y * -2.4}deg`);
      heroRef.current.style.setProperty('--ry', `${x * 2.4}deg`);
    };
    const onLeave = () => {
      if (!heroRef.current) return;
      heroRef.current.style.setProperty('--mx', '0px');
      heroRef.current.style.setProperty('--my', '0px');
      heroRef.current.style.setProperty('--rx', '0deg');
      heroRef.current.style.setProperty('--ry', '0deg');
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.14 }
    );
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <div className="progress-bar" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <section className="hero-section" ref={heroRef} id="top">
        <div className="hero-orbit orbit-a" aria-hidden="true" />
        <div className="hero-orbit orbit-b" aria-hidden="true" />
        <div className="hero-frame">
          <div className="hero-image" role="img" aria-label="Models in black tailoring walking through an architectural concrete stairwell" />
          <div className="hero-vignette" aria-hidden="true" />
          <header className="site-nav">
            <a className="wordmark" href="#top" aria-label="ZØNE home">Z<span>Ø</span>NE</a>
            <nav className="nav-links" aria-label="Main navigation">
              <a href="#archive" data-editable>Collection</a>
              <a href="#runway" data-editable>Architectural study</a>
              <a href="#runway" data-editable>Spatial archive</a>
              <a href="#archive" data-editable>The atelier</a>
            </nav>
          </header>

          <div className="hero-copy">
            <p className="eyebrow"><span>01—04</span> / studio zone / seoul—global</p>
            <h1 data-editable>Architectural<br /><em>form</em> // study 01</h1>
            <p className="hero-description" data-editable>An interactive exploration of physical tailoring, shadow cast, and brutalist volume. Crafted for the nomadic silhouette.</p>
          </div>

          <div className="hero-meta meta-left"><span>SCROLL TO DESCEND</span><span className="scroll-line" /></div>
          <div className="hero-meta meta-right"><span>37° 33′ 58″ N</span><span>126° 58′ 41″ E</span></div>
        </div>
      </section>

      <section className="manifesto-section" data-reveal>
        <div className="section-index">[ 02 — 04 ]</div>
        <div className="manifesto-statement">
          <p className="eyebrow">A wardrobe is a coordinate</p>
          <h2 data-editable>Cut from the<br /><span>space between</span><br />body + building.</h2>
        </div>
        <div className="manifesto-side">
          <p data-editable>ZØNE treats clothing as a portable room: a shelter, a shadow, a signal. Each piece is engineered to interrupt the everyday frame.</p>
          <a className="text-link" href="#archive" data-editable>View the archive <span>↘</span></a>
        </div>
      </section>

      <section className="runway-section" id="runway" data-reveal>
        <div className="section-topline"><span>[ 03 — 04 ] / motion study</span><span>runway transmission / 05 sec</span></div>
        <div className="runway-stage">
          <video className="runway-video" autoPlay muted loop playsInline poster="/assets/runway-reference.jpg" src="/assets/zone-runway.mp4" aria-label="Fashion model walking toward camera in a brutalist corridor" />
          <div className="runway-overlay" aria-hidden="true"><span>LIVE</span><span>01:04:17:09</span></div>
          <div className="runway-caption"><span className="eyebrow">Look 01 / forward motion</span><p data-editable>Make the entrance<br /><em>architectural.</em></p></div>
        </div>
        <div className="giant-mark" aria-label="ZØNE">Z<span>Ø</span>NE</div>
        <div className="runway-footer"><span>Model / ZN—01</span><span>Crop / Volume / Pace</span><span>Scroll for garments ↓</span></div>
      </section>

      <section className="archive-section" id="archive" data-reveal>
        <div className="archive-header">
          <div>
            <p className="eyebrow">[ 04 — 04 ] / the atelier</p>
            <h2 data-editable>Objects in<br /><em>motion.</em></h2>
          </div>
          <div className="archive-intro">
            <p data-editable>Three studies from the ZØNE wardrobe. Hover to inspect the cut; select a look to hold its signal.</p>
            <span className="archive-count">03 / 03</span>
          </div>
        </div>
        <div className="look-grid">
          {looks.map((look) => (
            <article
              key={look.index}
              className={`look-card ${activeLook === look.index ? 'is-selected' : ''} tint-${look.tint}`}
              onClick={() => setActiveLook(look.index)}
              onPointerMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                event.currentTarget.style.setProperty('--tilt-x', `${((y / rect.height) - 0.5) * -5}deg`);
                event.currentTarget.style.setProperty('--tilt-y', `${((x / rect.width) - 0.5) * 5}deg`);
              }}
              onPointerLeave={(event) => {
                event.currentTarget.style.setProperty('--tilt-x', '0deg');
                event.currentTarget.style.setProperty('--tilt-y', '0deg');
              }}
            >
              <div className="card-image-wrap"><img src={look.image} alt={`${look.name} — ${look.detail}`} /><span className="card-scan" /></div>
              <div className="card-top"><span>{look.index}</span><span>{look.code}</span></div>
              <div className="card-bottom"><div><h3 data-editable>{look.name}</h3><p data-editable>{look.detail}</p></div><span className="card-arrow">↗</span></div>
            </article>
          ))}
        </div>
        <div className="archive-end"><span>End of transmission</span><a href="#top" className="back-top">Return to top <span>↑</span></a></div>
      </section>

      <footer className="site-footer"><span>© 2026 ZØNE STUDIO</span><span>FORM IS A SIGNAL.</span><span>SEOUL / GLOBAL</span></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
