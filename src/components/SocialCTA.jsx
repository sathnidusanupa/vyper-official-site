import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './SocialCTA.css';

const YoutubeIcon = ({ size = 24, color = "currentColor" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

// Custom TikTok icon since Lucide doesn't have it natively built-in sometimes
const TikTokIcon = ({ size = 24, color = "currentColor" }) => (

  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const SocialCTA = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="social-cta-section" ref={sectionRef}>
      <div className="cta-container">
        <a 
          href="https://www.youtube.com/channel/UC2Il_Lx2mGNCI7qxGO-KfwQ" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="cta-card glass-panel yt-card interactive"
        >
          <div className="cta-icon-wrapper">
            <YoutubeIcon size={48} color="var(--text-primary)" />
          </div>
          <div className="cta-content">
            <h3>YOUTUBE</h3>
            <p>Subscribe for high-octane frag movies</p>
          </div>
          <div className="glow-accent yt-glow"></div>
        </a>

        <a 
          href="https://www.tiktok.com/@vyper.0fficial" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="cta-card glass-panel tt-card interactive"
        >
          <div className="cta-icon-wrapper">
            <TikTokIcon size={42} color="var(--text-primary)" />
          </div>
          <div className="cta-content">
            <h3>TIKTOK</h3>
            <p>Daily clips and short-form highlights</p>
          </div>
          <div className="glow-accent tt-glow"></div>
        </a>
      </div>
    </section>
  );
};

export default SocialCTA;
