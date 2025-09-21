import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

const App = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!svgRef.current || !pathRef.current) return;

      const svgElement = svgRef.current;
      const pathElement = pathRef.current;

      const distance = window.scrollY;
      const totalDistance = svgElement.clientHeight - window.innerHeight;
      
      if (totalDistance <= 0) {
        // If the SVG isn't taller than the viewport, just complete the animation.
        pathElement.style.strokeDashoffset = '0';
        return;
      }

      const percentage = distance / totalDistance;
      const pathLength = pathElement.getTotalLength();

      pathElement.style.strokeDasharray = `${pathLength}`;
      pathElement.style.strokeDashoffset = `${pathLength * (1 - percentage)}`;
    };

    // Set initial state on mount
    handleScroll();
    window.addEventListener('scroll', handleScroll);

    // Clean up event listener on unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {/* This div creates the scrollable area for the animation. Its height matches the SVG. */}
      <div style={{ height: '200vh' }} />
      <svg
        ref={svgRef}
        width="1000"
        height="2000"
        viewBox="0 0 1000 2000"
        fill="none"
        xmlns="http://www.w3.org/200 0/svg"
        className="squiggle"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d="M-24.5 101C285 315 5.86278 448.291 144.223 631.238C239.404 757.091 559.515 782.846 608.808 617.456C658.101 452.067 497.627 367.073 406.298 426.797C314.968 486.521 263.347 612.858 322.909 865.537C384.086 1125.06 79.3992 1007.94 100 1261.99C144.222 1807.35 819 1325 513 1142.5C152.717 927.625 -45 1916.5 1191.5 1852"
          stroke="#CD3C2F"
          strokeWidth="30"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    </>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
