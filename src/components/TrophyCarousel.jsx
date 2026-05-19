import React, { useRef, useState, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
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
  const [current, setCurrent] = useState(0); // index of the CENTER slide
  const [isAnimating, setIsAnimating] = useState(false);
  const trackRef  = useRef(null);
  const autoRef   = useRef(null);

  // Return the image index wrapping around
  const wrap = (i) => ((i % TOTAL) + TOTAL) % TOTAL;

  // Get prev / center / next indices
  const prev   = wrap(current - 1);
  const center = current;
  const next   = wrap(current + 1);

  const goTo = useCallback((dir) => {
    if (isAnimating) return;
    setIsAnimating(true);

    const cards = trackRef.current.querySelectorAll('.tc-card');
    // slide all cards left or right by one "slot"
    gsap.to(cards, {
      x: dir === 'next' ? '-=100%' : '+=100%',
      duration: 0.5,
      ease: 'power2.inOut',
      onComplete: () => {
        // Reset positions instantly and update state
        gsap.set(cards, { x: 0 });
        setCurrent((c) => wrap(dir === 'next' ? c + 1 : c - 1));
        setIsAnimating(false);
      },
    });
  }, [isAnimating, current]);

  // Auto-advance every 3 s
  useEffect(() => {
    autoRef.current = setInterval(() => goTo('next'), 3000);
    return () => clearInterval(autoRef.current);
  }, [goTo]);

  // Pause auto on hover
  const pauseAuto  = () => clearInterval(autoRef.current);
  const resumeAuto = () => {
    autoRef.current = setInterval(() => goTo('next'), 3000);
  };

  // Positions: left | center | right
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
                key={`${slotIdx}-${imgIdx}`}
                className={`tc-card ${isCenter ? 'tc-card--active' : 'tc-card--side'}`}
                onClick={() => {
                  if (!isCenter) goTo(slotIdx === 0 ? 'prev' : 'next');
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
    </div>
  );
};

export default TrophyCarousel;
