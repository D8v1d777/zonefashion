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
              <a href="#runway" data-editable>The form</a>
              <a href="#runway" data-editable>Spatial archive</a>
              <a href="#archive" data-editable>The atelier</a>
            </nav>
          </header>

          <div className="hero-copy">
            <p className="eyebrow">ZØNE / seoul—global</p>
            <h1 data-editable>Architectural<br /><em>form</em></h1>
            <p className="hero-description" data-editable>Sharp tailoring, soft movement, and a little tension. Made for the way you move through the city.</p>
          </div>

          <div className="hero-meta meta-left"><span>SCROLL TO DESCEND</span><span className="scroll-line" /></div>
          <div className="hero-meta meta-right"><span>37° 33′ 58″ N</span><span>126° 58′ 41″ E</span></div>
        </div>
      </section>

      <section className="manifesto-section" data-reveal>
        <div className="section-index">[ 02 — 04 ]</div>
        <div className="manifesto-statement">
          <p className="eyebrow">Clothes with a point of view</p>
          <h2 data-editable>Clothes that hold<br /><span>their shape</span><br />in real life.</h2>
        </div>
        <div className="manifesto-side">
          <p data-editable>ZØNE makes pieces that feel sharp without trying too hard. Strong lines, easy movement, nothing extra.</p>
          <a className="text-link" href="#archive" data-editable>See the pieces <span>↘</span></a>
        </div>
      </section>

      <section className="runway-section" id="runway" data-reveal>
        <div className="runway-stage">
          <video className="runway-video" autoPlay muted loop playsInline poster="/assets/runway-reference.jpg" src="/assets/zone-runway.mp4" aria-label="Fashion model walking toward camera in a brutalist corridor" />
        </div>
        <div className="giant-mark" aria-label="ZØNE">Z<span>Ø</span>NE</div>
      </section>

      <section className="archive-section" id="archive" data-reveal>
        <div className="archive-header">
          <div>
            <p className="eyebrow">The pieces</p>
            <h2 data-editable>Made to<br /><em>move.</em></h2>
          </div>
          <div className="archive-intro">
            <p data-editable>Three ZØNE pieces. Pick one and take a closer look.</p>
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
        <div className="archive-end"><span>That’s all for now</span><a href="#top" className="back-top">Back to top <span>↑</span></a></div>
      </section>

      <footer className="site-footer"><span>© 2026 ZØNE STUDIO</span><span>FORM IS A SIGNAL.</span><span>SEOUL / GLOBAL</span></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
