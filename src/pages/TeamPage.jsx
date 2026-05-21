import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TrophyCarousel from '../components/TrophyCarousel';
import './TeamPage.css';

gsap.registerPlugin(ScrollTrigger);

const TargetIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>
    <line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/>
    <line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/>
  </svg>
);
const CrosshairIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/>
    <line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/>
  </svg>
);
const ShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const StarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const roster = [
  {
    id: 1,
    name: "VYPER",
    tag: "@vyper.0fficial",
    role: "COACH & MANAGER",
    roleColor: "red",
    image: "player_vyper.png",
    icon: <StarIcon />,
    highlight: false,
  },
  {
    id: 2,
    name: "JACK",
    tag: "@jack_fuzz",
    role: "CAPTAIN",
    roleColor: "cyan",
    image: "player_jack.jpeg",
    icon: <TargetIcon />,
    highlight: true,
  },
  {
    id: 3,
    name: "ROWD",
    tag: "@rowd_fuzz",
    role: "RUSHER",
    roleColor: "red",
    image: "player_rowd.jpeg",
    icon: <ShieldIcon />,
    highlight: false,
  },
  {
    id: 4,
    name: "X MAN",
    tag: "@xman_fuzz",
    role: "SNIPER",
    roleColor: "cyan",
    image: "player_xman.jpeg",
    icon: <CrosshairIcon />,
    highlight: false,
  },
  {
    id: 5,
    name: "HYPER",
    tag: "@hyper_fuzz",
    role: "RUSHER",
    roleColor: "red",
    image: "player_hyper.jpeg",
    icon: <ShieldIcon />,
    highlight: false,
  },
  {
    id: 6,
    name: "DENUWAN",
    tag: "@denuwan_fuzz",
    role: "FRAGGER",
    roleColor: "red",
    image: "player_denuwan.jpeg",
    icon: <ShieldIcon />,
    highlight: false,
  },
];

const achievements = [
  { id: 1, year: "2025", title: "Global Cyber Cup", position: "1st Place", prize: "$250,000" },
  { id: 2, year: "2024", title: "Neon Series Finals", position: "2nd Place", prize: "$100,000" },
  { id: 3, year: "2024", title: "Regional Qualifiers", position: "1st Place", prize: "$50,000" },
];

const TrophyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="8 7 4 7 4 4 20 4 20 7 16 7"/>
    <path d="M8 7v8a4 4 0 0 0 8 0V7"/><line x1="12" y1="19" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/>
  </svg>
);

// ── Individual card — has its own ref so hooks are legal ──────────────────
const RosterCard = ({ player }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const rotateX = ((e.clientY - rect.top  - rect.height / 2) / (rect.height / 2)) * -10;
    const rotateY = ((e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2)) *  10;
    gsap.to(card, { rotateX, rotateY, transformPerspective: 1000, ease: 'power1.out', duration: 0.3 });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, ease: 'power3.out', duration: 0.5 });
  };

  return (
    <div
      className={`roster-card interactive${player.highlight ? ' roster-card--highlight' : ''}`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="card-inner glass-panel">
        {/* Photo */}
        <div className="player-image">
          <img src={`/images/${player.image}`} alt={player.name} />
          {/* Role badge */}
          <div className={`role-badge role-badge--${player.roleColor}`}>
            {player.icon}
            <span>{player.role}</span>
          </div>
          {/* Highlight crown */}
          {player.highlight && <div className="highlight-crown">★ CAPTAIN</div>}
        </div>

        {/* Info */}
        <div className="player-info">
          <h2 className="player-name">{player.name}</h2>
          <p className="player-tag">{player.tag}</p>
          <div className={`player-role-pill player-role-pill--${player.roleColor}`}>
            {player.icon}
            <span>{player.role}</span>
          </div>
        </div>

        <div className="neon-border"></div>
      </div>
    </div>
  );
};

// ── Video clips data — add your files to public/videos/ ─────────────────
const clips = [
  {
    id: 1,
    src: '/videos/clip1.mp4',
    title: 'SQUAD WIPE — FUZZ DEMON',
    tag: 'FREE FIRE',
  },
  {
    id: 2,
    src: '/videos/clip2.mp4',
    title: 'CLUTCH PLAYS COMPILATION',
    tag: 'HIGHLIGHTS',
  },
  {
    id: 3,
    src: '/videos/clip3.mp4',
    title: 'RANKED MATCH HIGHLIGHTS',
    tag: 'RANKED',
  },
  {
    id: 4,
    src: '/videos/clip4.mp4',
    title: 'TEAM PLAY — BOOYAH',
    tag: 'SCRIMS',
  },
];

// ── Single auto-play video card ───────────────────────────────────────────
const VideoCard = ({ clip }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Play when scrolled into view, pause when out
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <div className="vid-card interactive">
      <div className="vid-thumb-wrap">
        {hasError ? (
          <div className="vid-placeholder">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polygon points="5 3 19 12 5 21 5 3" fill="rgba(255,26,26,0.3)" stroke="var(--accent-red)"/>
            </svg>
            <p>Add video file:<br/><code>{clip.src}</code></p>
          </div>
        ) : (
          <video
            ref={videoRef}
            src={clip.src}
            muted
            loop
            playsInline
            preload="metadata"
            className="vid-element"
            onError={() => setHasError(true)}
            onClick={togglePlay}
          />
        )}
        {/* Overlay controls */}
        {!hasError && (
          <div className={`vid-overlay ${isPlaying ? 'playing' : ''}`} onClick={togglePlay}>
            <button className="vid-play-btn">
              {isPlaying ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                  <rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
              )}
            </button>
          </div>
        )}
        {/* Mute/Unmute button */}
        {!hasError && (
          <button className="vid-mute-btn" onClick={toggleMute} title={isMuted ? 'Unmute' : 'Mute'}>
            {isMuted ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="rgba(255,255,255,0.2)"/>
                <line x1="23" y1="9" x2="17" y2="15"/>
                <line x1="17" y1="9" x2="23" y2="15"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="rgba(255,255,255,0.2)"/>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
              </svg>
            )}
          </button>
        )}
        <div className="vid-tag">{clip.tag}</div>
      </div>
      <div className="vid-info">
        <h4>{clip.title}</h4>
        <div className="vid-live-dot"><span></span>LIVE GAMEPLAY</div>
      </div>
    </div>
  );
};

// ── Page ─────────────────────────────────────────────────────────────────
const TeamPage = () => {
  const pageRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        opacity: 0, y: 50, duration: 1, ease: 'power3.out', delay: 0.5,
      });

      gsap.from('.roster-card', {
        scrollTrigger: { trigger: '.roster-grid', start: 'top 80%' },
        y: 100, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'back.out(1.2)',
      });

      gsap.from('.achievement-item', {
        scrollTrigger: { trigger: '.achievements-timeline', start: 'top 75%' },
        x: -60, opacity: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out',
      });

      gsap.from('.clip-reel-header', {
        scrollTrigger: { trigger: '.clip-reel-section', start: 'top 80%' },
        y: 40, opacity: 0, duration: 0.7, ease: 'power2.out',
      });

      gsap.from('.vid-card', {
        scrollTrigger: { trigger: '.vid-grid', start: 'top 80%' },
        y: 80, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'back.out(1.2)',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="team-page" ref={pageRef}>

      {/* ── Header ── */}
      <div className="team-header-section">
        <div className="team-logo-container">
          <img src="/images/fuzz-demon-logo.png" alt="Fuzz Demon" className="team-logo-main" />
        </div>
        <h1 className="team-title glitch-hover" data-text="FUZZ DEMON" ref={headerRef}>
          FUZZ DEMON
        </h1>
        <p className="team-subtitle">Elite Tactics. Unmatched Firepower.</p>
      </div>

      {/* ── Roster Grid ── */}
      <div className="roster-section">
        <div className="roster-grid">
          {roster.map((player) => (
            <RosterCard key={player.id} player={player} />
          ))}
        </div>
      </div>

      {/* ── Gameplay Reel ── */}
      <div className="clip-reel-section">
        <div className="clip-reel-header">
          <h2 className="section-heading">GAMEPLAY REEL</h2>
          <p className="clip-reel-sub">Watch the Fuzz Demon squad in action — live ranked matches, clutch plays & tournament highlights.</p>
        </div>
        <div className="vid-grid">
          {clips.map((clip) => (
            <VideoCard key={clip.id} clip={clip} />
          ))}
        </div>
      </div>

      {/* ── Winning Moments Carousel ── */}
      <TrophyCarousel />

    </div>
  );
};

export default TeamPage;

