import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
  const titleRef = useRef(null);
  const subTitleRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    // Parallax effect on mouse move — two layers at different speeds
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xNorm = clientX / window.innerWidth - 0.5;
      const yNorm = clientY / window.innerHeight - 0.5;
      
      // Background moves more (depth)
      gsap.to('.hero-bg', {
        x: xNorm * 30,
        y: yNorm * 30,
        duration: 1.2,
        ease: 'power2.out'
      });

      // Character moves less (foreground)
      gsap.to('.hero-char', {
        x: xNorm * 10,
        y: yNorm * 8,
        duration: 1,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Initial animations
    const tl = gsap.timeline({ delay: 0.5 });
    
    // Animate title letters
    const letters = titleRef.current.querySelectorAll('.char');
    tl.fromTo(letters, 
      { opacity: 0, y: 50, rotateX: -90 },
      { opacity: 1, y: 0, rotateX: 0, stagger: 0.05, duration: 0.8, ease: 'back.out(1.7)' }
    )
    .fromTo(subTitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      "-=0.4"
    );

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Split text for animation
  const titleText = "VYPER OFFICIAL";
  const renderTitle = () => {
    return titleText.split(' ').map((word, wIdx) => (
      <span key={wIdx} className="word" style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
        {word.split('').map((char, cIdx) => (
          <span key={cIdx} className="char" style={{ display: 'inline-block' }}>
            {char}
          </span>
        ))}
        {wIdx < titleText.split(' ').length - 1 && (
          <span className="char" style={{ display: 'inline-block' }}>&nbsp;</span>
        )}
      </span>
    ));
  };

  return (
    <section className="hero-section" ref={heroRef}>
      {/* Layer 1 — Background scenery */}
      <div className="hero-bg" style={{ backgroundImage: `url('/images/hero-bg.png')` }}></div>

      {/* Layer 2 — Character (separate img, always centered) */}
      <div className="hero-char-wrap">
        <img src="/images/hero-char.png" alt="Vyper Character" className="hero-char" />
      </div>

      {/* Darken overlay */}
      <div className="hero-overlay"></div>
      
      {/* Particles */}
      <div className="particles">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}></div>
        ))}
      </div>

      <div className="hero-content">
        <h1 className="hero-title glitch-hover" ref={titleRef} data-text={titleText}>
          {renderTitle()}
        </h1>
        <p className="hero-subtitle" ref={subTitleRef}>
          Dominate the Grid. Stay in the Shadows.
        </p>
      </div>

      <div className="scroll-indicator">
        <ChevronDown size={32} color="var(--accent-red)" className="bounce-anim" />
      </div>
    </section>
  );
};

export default HeroSection;
