import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Loader.css';

const Loader = ({ onComplete }) => {
  const loaderRef = useRef(null);
  const logoRef = useRef(null);
  const textRef = useRef(null);
  const [loadingText, setLoadingText] = useState('');
  
  const fullText = "INITIALIZING VYPER PROTOCOL...";

  useEffect(() => {
    // Typewriter effect
    let currentIndex = 0;
    const typeInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setLoadingText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
      }
    }, 50);

    // GSAP Timeline
    const tl = gsap.timeline({
      onComplete: onComplete
    });

    tl.to(logoRef.current, {
      scale: 1.1,
      filter: 'drop-shadow(0 0 30px rgba(255, 26, 26, 0.8))',
      duration: 1.5,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    })
    .to(loaderRef.current, {
      clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
      duration: 1,
      ease: 'power4.inOut',
      delay: 0.2
    });

    return () => clearInterval(typeInterval);
  }, [onComplete]);

  return (
    <div className="loader-container" ref={loaderRef}>
      <div className="loader-content">

        {/* Circular logo with spinning rings */}
        <div className="loader-logo-wrapper">
          <div className="loader-ring"></div>
          <div className="loader-ring-inner"></div>
          <div className="loader-dot"></div>
          <img
            src="/images/vyper-logo.png"
            alt="Vyper Logo"
            className="loader-logo"
            ref={logoRef}
          />
        </div>

        {/* Animated progress bar */}
        <div className="loader-progress-track">
          <div className="loader-progress-fill"></div>
        </div>

        {/* Typewriter text */}
        <div className="loader-text" ref={textRef}>
          {loadingText}<span className="loader-cursor">_</span>
        </div>

      </div>
    </div>
  );
};

export default Loader;
