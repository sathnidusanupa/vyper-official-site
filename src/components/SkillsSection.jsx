import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './SkillsSection.css';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    id: 1,
    title: '3D ARTIST',
    desc: 'Crafting hyper-realistic environments, weapon skins, character renders, and cinematic visual assets using Blender & Cinema 4D.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    accent: 'red',
    level: 88,
  },
  {
    id: 2,
    title: 'WEB DEVELOPER',
    desc: 'Building immersive, high-performance websites and web apps with React, Three.js, GSAP, and cutting-edge frontend technologies.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    accent: 'cyan',
    level: 92,
  },
  {
    id: 3,
    title: 'VIDEO EDITOR',
    desc: 'Producing high-octane frag movies, cinematic montages, and viral short-form content — edited to match every beat drop.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7"/>
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
      </svg>
    ),
    accent: 'red',
    level: 95,
  },
  {
    id: 4,
    title: 'VFX ARTIST',
    desc: 'Designing explosive motion graphics, neon glitch effects, particle systems, and cinematic VFX overlays for gaming content.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8l1.5 3H17l-2.5 1.8.9 3L12 14l-3.4 1.8.9-3L7 11h3.5z"/>
      </svg>
    ),
    accent: 'cyan',
    level: 90,
  },
  {
    id: 5,
    title: 'GAMER',
    desc: 'Elite Free Fire competitor with 10,000+ hours of gameplay. IGL, strategist, and high-ranking squad leader in competitive lobbies.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="6" y1="12" x2="10" y2="12"/>
        <line x1="8" y1="10" x2="8" y2="14"/>
        <circle cx="15" cy="11" r="1" fill="currentColor"/>
        <circle cx="17" cy="13" r="1" fill="currentColor"/>
        <path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/>
      </svg>
    ),
    accent: 'red',
    level: 97,
  },
  {
    id: 6,
    title: 'ESPORT MANAGER',
    desc: 'Leading the Fuzz Demon squad — scouting talent, coordinating tournament strategies, scheduling scrims, and managing team operations.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    accent: 'cyan',
    level: 85,
  },
];

const SkillsSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header reveal
      gsap.from('.skills-section-header', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      // Cards stagger on scroll
      gsap.from('.skill-card', {
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 80%',
        },
        y: 80,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'back.out(1.4)',
      });

      // Progress bars animate on scroll
      gsap.utils.toArray('.skill-progress-fill').forEach((bar) => {
        const level = bar.getAttribute('data-level');
        gsap.from(bar, {
          scrollTrigger: {
            trigger: bar,
            start: 'top 90%',
          },
          width: '0%',
          duration: 1.2,
          ease: 'power2.out',
          delay: 0.3,
        });
        gsap.to(bar, {
          scrollTrigger: {
            trigger: bar,
            start: 'top 90%',
          },
          width: `${level}%`,
          duration: 1.2,
          ease: 'power2.out',
          delay: 0.3,
        });
      });

      // Partner badge pulse
      gsap.from('.partner-badge', {
        scrollTrigger: {
          trigger: '.partner-badge',
          start: 'top 90%',
        },
        scale: 0.5,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(2)',
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="skills-section" ref={sectionRef}>
      <div className="skills-container">

        {/* Garena Official Partner Badge */}
        <div className="partner-badge-wrapper">
          <div className="partner-badge interactive">
            <div className="partner-badge-glow"></div>
            <div className="partner-badge-inner">
              <div className="partner-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <div className="partner-text">
                <span className="partner-label">OFFICIAL PARTNER</span>
                <span className="partner-brand">GARENA FREE FIRE</span>
              </div>
              <div className="partner-verified">✓ VERIFIED</div>
            </div>
            <div className="partner-border-anim"></div>
          </div>
        </div>

        {/* Section Header */}
        <div className="skills-section-header">
          <h2 className="skills-title">SKILLS & EXPERTISE</h2>
          <div className="title-underline"></div>
          <p className="skills-subtitle">
            A multi-disciplined creative force — from competitive gameplay to digital production.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill.id} className={`skill-card skill-card--${skill.accent} interactive`}>
              <div className="skill-card-inner">
                <div className={`skill-icon skill-icon--${skill.accent}`}>
                  {skill.icon}
                </div>
                <h3 className="skill-name">{skill.title}</h3>
                <p className="skill-desc">{skill.desc}</p>
                <div className="skill-level-row">
                  <span className="skill-level-label">PROFICIENCY</span>
                  <span className="skill-level-pct">{skill.level}%</span>
                </div>
                <div className="skill-progress-track">
                  <div
                    className={`skill-progress-fill skill-progress-fill--${skill.accent}`}
                    data-level={skill.level}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <div className="skill-card-glow"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
