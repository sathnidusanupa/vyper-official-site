import React, { useEffect, useRef } from 'react';
import './Cursor.css';

const Cursor = () => {
  const cursorDot = useRef(null);
  const cursorOutline = useRef(null);
  const requestRef = useRef(null);

  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = 'none';

    const onMouseMove = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      
      // Instantly move the inner dot
      if (cursorDot.current) {
        cursorDot.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const updateLoop = () => {
      // Lerp for the outer outline
      pos.current.x += (target.current.x - pos.current.x) * 0.15;
      pos.current.y += (target.current.y - pos.current.y) * 0.15;

      if (cursorOutline.current) {
        cursorOutline.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      requestRef.current = requestAnimationFrame(updateLoop);
    };

    window.addEventListener('mousemove', onMouseMove);
    requestRef.current = requestAnimationFrame(updateLoop);

    // Hover effects on interactive elements
    const handleMouseOver = (e) => {
      const targetElement = e.target;
      if (
        targetElement.tagName.toLowerCase() === 'a' ||
        targetElement.tagName.toLowerCase() === 'button' ||
        targetElement.closest('a') ||
        targetElement.closest('button') ||
        targetElement.classList.contains('interactive')
      ) {
        cursorOutline.current.classList.add('cursor-hover');
      }
    };

    const handleMouseOut = (e) => {
      if (cursorOutline.current) {
         cursorOutline.current.classList.remove('cursor-hover');
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(requestRef.current);
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <>
      <div ref={cursorDot} className="cursor-dot"></div>
      <div ref={cursorOutline} className="cursor-outline"></div>
    </>
  );
};

export default Cursor;
