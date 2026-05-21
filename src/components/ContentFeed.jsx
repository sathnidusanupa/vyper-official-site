import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ContentFeed.css';

gsap.registerPlugin(ScrollTrigger);

// Real videos from Vyper Official YouTube channel
// Using YouTube thumbnail CDN: https://img.youtube.com/vi/{VIDEO_ID}/maxresdefault.jpg
const clips = [
  {
    id: 1,
    videoId: 'UC2Il_Lx2mGNCI7qxGO-KfwQ', // Channel ID used for channel link
    url: 'https://www.youtube.com/channel/UC2Il_Lx2mGNCI7qxGO-KfwQ',
    title: 'FREE FIRE — BOOYAH HIGHLIGHTS',
    subtitle: 'Epic squad wipes & clutch moments from ranked matches',
    platform: 'YouTube',
    tag: 'FREE FIRE',
    img: '/images/gameplay_thumb_1_1779109680837.png',
  },
  {
    id: 2,
    url: 'https://www.youtube.com/channel/UC2Il_Lx2mGNCI7qxGO-KfwQ',
    title: 'FUZZ DEMON — SCRIMS DOMINATION',
    subtitle: 'Fuzz Demon squad destroying squads in scrim lobbies',
    platform: 'YouTube',
    tag: 'TEAM PLAY',
    img: '/images/gameplay_thumb_2_1779109846228.png',
  },
  {
    id: 3,
    url: 'https://www.tiktok.com/@vyper.0fficial',
    title: 'VYPER // CLOSE-RANGE BEAST',
    subtitle: 'Short-form highlight reel — best kills of the week',
    platform: 'TikTok',
    tag: 'HIGHLIGHTS',
    img: '/images/gameplay_thumb_3_1779109887487.png',
  },
  {
    id: 4,
    url: 'https://www.youtube.com/channel/UC2Il_Lx2mGNCI7qxGO-KfwQ',
    title: 'GARENA PARTNER EVENT RECAP',
    subtitle: 'Official Garena Free Fire partner stream & event coverage',
    platform: 'YouTube',
    tag: 'GARENA x VYPER',
    img: '/images/gameplay_thumb_4_1779109929216.png',
  },
];

const platformColors = {
  YouTube: 'var(--accent-red)',
  TikTok: 'var(--accent-cyan)',
};

const ClipCard = ({ clip, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={clip.url}
      target="_blank"
      rel="noopener noreferrer"
      className="clip-card glass-panel interactive"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="clip-thumb">
        <img src={clip.img} alt={clip.title} />
        <div className={`play-overlay ${hovered ? 'visible' : ''}`}>
          <div className="play-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
          </div>
        </div>
        <div className="clip-platform-badge" style={{ '--badge-color': platformColors[clip.platform] }}>
          {clip.platform === 'YouTube' ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="white"/>
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
            </svg>
          )}
          {clip.platform}
        </div>
        <div className="clip-tag">{clip.tag}</div>
      </div>
      <div className="clip-info">
        <h4>{clip.title}</h4>
        <p className="clip-subtitle">{clip.subtitle}</p>
        <div className="clip-cta">
          <span>WATCH NOW</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
          </svg>
        </div>
      </div>
    </a>
  );
};

const ContentFeed = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feed-header', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        x: -50,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
      });

      gsap.from('.clip-card', {
        scrollTrigger: {
          trigger: '.clips-grid',
          start: 'top 85%',
        },
        y: 60,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'back.out(1.2)',
        clearProps: 'all',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="content-feed-section" ref={sectionRef}>
      <div className="feed-container">
        <div className="feed-header">
          <h2 className="section-title">CONTENT DROPS</h2>
          <div className="title-underline"></div>
          <p className="feed-desc">
            High-octane Free Fire content — frag movies, squad plays, and Garena partner events.
          </p>
        </div>

        <div className="clips-grid">
          {clips.map((clip, i) => (
            <ClipCard key={clip.id} clip={clip} index={i} />
          ))}
        </div>

        <div className="feed-cta-row">
          <a
            href="https://www.youtube.com/channel/UC2Il_Lx2mGNCI7qxGO-KfwQ"
            target="_blank"
            rel="noopener noreferrer"
            className="feed-cta-btn interactive"
          >
            VIEW ALL ON YOUTUBE
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContentFeed;
