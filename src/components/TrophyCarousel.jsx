import React, { useRef, useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import './TrophyCarousel.css';

const trophyImages = [
  { id: 1,  src: '/images/trophy_1.jpg',  caption: 'WINNING MOMENT' },
  { id: 2,  src: '/images/trophy_2.jpg',  caption: 'BOOYAH SQUAD'   },
  { id: 3,  src: '/images/trophy_3.jpg',  caption: 'TOURNAMENT WIN'  },
  { id: 4,  src: '/images/trophy_4.jpg',  caption: 'CHAMPIONS'       },
  { id: 5,  src: '/images/trophy_5.jpg',  caption: 'ELITE FINISH'    },
  { id: 6,  src: '/images/trophy_6.jpg',  caption: 'SQUAD VICTORY'   },
  { id: 7,  src: '/images/trophy_7.jpg',  caption: 'CLUTCH WIN'      },
  { id: 8,  src: '/images/trophy_8.jpg',  caption: 'TOP SQUAD'       },
  { id: 9,  src: '/images/trophy_9.jpg',  caption: 'RANKED BOOYAH'   },
  { id: 10, src: '/images/trophy_10.jpg', caption: 'FINAL CIRCLE'    },
  { id: 11, src: '/images/trophy_11.jpg', caption: 'FUZZ DEMON WIN'  },
];

const TOTAL = trophyImages.length;

const TrophyCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [expandedImg, setExpandedImg] = useState(null);
  const trackRef  = useRef(null);
  const autoRef   = useRef(null);

  const wrap = (i) => ((i % TOTAL) + TOTAL) % TOTAL;

  const prev   = wrap(current - 1);
  const center = current;
  const next   = wrap(current + 1);

  const goTo = useCallback((dir) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((c) => wrap(dir === 'next' ? c + 1 : c - 1));
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  // Auto-advance every 3s
  useEffect(() => {
    autoRef.current = setInterval(() => goTo('next'), 3000);
    return () => clearInterval(autoRef.current);
  }, [goTo]);

  const pauseAuto  = () => clearInterval(autoRef.current);
  const resumeAuto = () => {
    autoRef.current = setInterval(() => goTo('next'), 3000);
  };

  // Expand center image
  const handleCenterClick = (img) => {
    pauseAuto();
    setExpandedImg(img);
    // Prevent body scroll when lightbox is open
    document.body.style.overflow = 'hidden';
  };

  // Close lightbox
  const closeLightbox = () => {
    setExpandedImg(null);
    document.body.style.overflow = '';
    resumeAuto();
  };

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && expandedImg) closeLightbox();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [expandedImg]);

  const slots = [prev, center, next];

  return (
    <div className="trophy-carousel-wrapper">
      {/* Header */}
      <div className="tc-header">
        <h2 className="section-heading">WINNING MOMENTS</h2>
        <p className="tc-sub">Championship highlights from the Fuzz Demon squad</p>
      </div>

      {/* Carousel */}
      <div
        className="tc-stage"
        onMouseEnter={pauseAuto}
        onMouseLeave={resumeAuto}
      >
        <div className="tc-track" ref={trackRef}>
          {slots.map((imgIdx, slotIdx) => {
            const isCenter = slotIdx === 1;
            const img      = trophyImages[imgIdx];
            return (
              <div
                key={`slot-${slotIdx}`}
                className={`tc-card ${isCenter ? 'tc-card--active' : 'tc-card--side'}`}
                onClick={() => {
                  if (isCenter) {
                    handleCenterClick(img);
                  } else {
                    goTo(slotIdx === 0 ? 'prev' : 'next');
                  }
                }}
              >
                <div className="tc-img-wrap">
                  <img src={img.src} alt={img.caption} draggable="false" />
                  {isCenter && (
                    <div className="tc-overlay">
                      <span className="tc-caption">{img.caption}</span>
                    </div>
                  )}
                  {isCenter && <div className="tc-glow-ring"></div>}
                  {isCenter && (
                    <div className="tc-expand-hint">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 3 21 3 21 9"/>
                        <polyline points="9 21 3 21 3 15"/>
                        <line x1="21" y1="3" x2="14" y2="10"/>
                        <line x1="3" y1="21" x2="10" y2="14"/>
                      </svg>
                      <span>CLICK TO EXPAND</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dot indicators */}
        <div className="tc-dots">
          {trophyImages.map((_, i) => (
            <button
              key={i}
              className={`tc-dot ${i === center ? 'tc-dot--active' : ''}`}
              onClick={() => {
                if (isAnimating || i === center) return;
                goTo(i > center ? 'next' : 'prev');
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Arrow buttons */}
        <button className="tc-arrow tc-arrow--left"  onClick={() => goTo('prev')}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <button className="tc-arrow tc-arrow--right" onClick={() => goTo('next')}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>

      {/* Counter */}
      <p className="tc-counter">{center + 1} / {TOTAL}</p>

      {/* Lightbox — rendered via Portal directly on document.body 
           so it escapes any parent transform/overflow constraints */}
      {expandedImg && createPortal(
        <div className="tc-lightbox" onClick={closeLightbox}>
          <div className="tc-lightbox-backdrop" />
          <div className="tc-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="tc-lightbox-close" onClick={closeLightbox} aria-label="Close">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
            <img src={expandedImg.src} alt={expandedImg.caption} className="tc-lightbox-img" />
            <div className="tc-lightbox-caption">{expandedImg.caption}</div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default TrophyCarousel;
