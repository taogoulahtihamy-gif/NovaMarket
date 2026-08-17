import { useEffect, useRef, useState } from 'react';
import { storyDefinitions } from '../data/stories.js';
import { Icon } from './Icon.jsx';
import { Link } from './Link.jsx';
import { handleImageError, productPlaceholder } from '../utils/images.js';

export function VideoStories({ products, navigate }) {
  const railRef = useRef(null);
  const videoRefs = useRef({});
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const stories = storyDefinitions.map((story) => ({ ...story, product: products[story.productIndex % Math.max(products.length, 1)] }));

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update(); media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(Number(visible.target.dataset.storyIndex));
    }, { root: rail, threshold: [.55, .75] });
    rail.querySelectorAll('.story-card').forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [stories.length]);

  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([index, video]) => {
      if (!video) return;
      if (Number(index) === active && !paused && !reducedMotion) video.play()?.catch(() => {});
      else video.pause();
    });
  }, [active, paused, reducedMotion]);

  const scroll = (direction) => railRef.current?.scrollBy({ left: direction * railRef.current.clientWidth * .82, behavior: reducedMotion ? 'auto' : 'smooth' });
  const activate = (index) => { setActive(index); setPaused(false); };
  const selectStory = (index) => {
    setActive(index);
    const rail = railRef.current;
    const card = rail?.children[index];
    if (rail && card) rail.scrollTo({ left: card.offsetLeft - rail.offsetLeft, behavior: reducedMotion ? 'auto' : 'smooth' });
  };
  const playWhenReady = (index) => { if (index === active && !paused && !reducedMotion) videoRefs.current[index]?.play()?.catch(() => {}); };

  return <section className="story-section" aria-labelledby="story-title"><div className="story-heading"><div><span className="eyebrow">À découvrir en vidéo</span><h2 id="story-title">En ce moment sur NovaMarket</h2><p>Des nouveautés, des idées et des visages qui racontent une boutique ouverte sur le monde.</p></div><div className="story-arrows"><button onClick={() => scroll(-1)} aria-label="Stories précédentes"><Icon name="chevronLeft"/></button><button onClick={() => scroll(1)} aria-label="Stories suivantes"><Icon name="chevronRight"/></button></div></div><div className="story-rail" ref={railRef} aria-label="Stories NovaMarket">{stories.map((story, index) => { const product = story.product; const isActive = index === active; const poster = story.poster || product?.image || productPlaceholder; return <article key={story.id} className={`story-card ${isActive ? 'active' : ''}`} data-story-index={index} onMouseEnter={() => activate(index)} onFocus={() => activate(index)}><div className="story-progress" aria-hidden="true"><i key={`${index}-${isActive}-${paused}`} className={isActive && !paused ? 'running' : ''}/></div>{story.video ? <video ref={(node) => { videoRefs.current[index] = node; }} src={isActive ? story.video : undefined} poster={poster} muted loop playsInline preload="none" onCanPlay={() => playWhenReady(index)} aria-label={`Vidéo : ${story.title}`}/> : <img className="story-poster" src={poster} alt="" loading="lazy" onError={handleImageError}/>}<div className="story-shade"/><button className="story-play" onClick={() => setPaused((value) => !value)} aria-label={paused ? `Lire la story ${story.title}` : `Mettre en pause la story ${story.title}`}><Icon name={paused ? 'play' : 'pause'} size={15} fill={paused ? 'currentColor' : 'none'}/></button><div className="story-copy"><span>{story.eyebrow}</span><h3>{story.title}</h3><p>{story.offer}</p><Link to={product ? `/products/${product.id}` : '/products'} navigate={navigate}>{story.action} <Icon name="arrow" size={14}/></Link></div></article>; })}</div><div className="story-dots" aria-label={`Story ${active + 1} sur ${stories.length}`}>{stories.map((story, index) => <button key={story.id} className={index === active ? 'active' : ''} onClick={() => selectStory(index)} aria-label={`Afficher la story ${index + 1}`}/>)}</div></section>;
}
