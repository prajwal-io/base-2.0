"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { backtoBaseCrewArtwork } from "@/data/crewArtwork";
import { projectGlobe } from "@/lib/globe-projection";

const CREW = [
  { kind: "builder", x: 185, y: 0, width: 50, height: 102 },
  { kind: "creator", x: 324, y: 125, width: 56, height: 136 },
  { kind: "connector", x: 40, y: 125, width: 56, height: 136 },
  { kind: "founder", x: 184, y: 284, width: 52, height: 80 },
] as const;

const INITIAL_ANGLE = -15;
const INITIAL_GLOBE = projectGlobe(INITIAL_ANGLE);

export function FaqGlobeScene() {
  const sceneRef = useRef<HTMLElement>(null);
  const landRef = useRef<SVGPathElement>(null);
  const gridRef = useRef<SVGPathElement>(null);
  const angleRef = useRef(INITIAL_ANGLE);
  const inView = useInView(sceneRef);
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const clipId = `faq-globe-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    if (!inView || paused || reducedMotion) return;
    let frame = 0;
    let previous = 0;
    function tick(time: number) {
      if (!previous) previous = time;
      const elapsed = time - previous;
      if (elapsed >= 1000 / 24) {
        angleRef.current = (angleRef.current + Math.min(elapsed, 100) * 0.018) % 360;
        previous = time;
        const globe = projectGlobe(angleRef.current);
        landRef.current?.setAttribute("d", globe.land);
        gridRef.current?.setAttribute("d", globe.grid);
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, paused, reducedMotion]);

  return (
    <figure ref={sceneRef} className="faq-globe-scene mx-auto lg:mx-0" data-in-view={inView} data-paused={paused}>
      <svg
        className="faq-globe-art"
        viewBox="0 0 420 376"
        role="img"
        aria-labelledby={`${clipId}-title ${clipId}-description`}
      >
        <title id={`${clipId}-title`}>BacktoBase people around a connected world</title>
        <desc id={`${clipId}-description`}>
          Illustrated builders, creators, and community members gather around a gently turning globe.
        </desc>
        <defs>
          <clipPath id={clipId}>
            <circle cx="210" cy="192" r="91" />
          </clipPath>
          <radialGradient id={`${clipId}-surface`} cx="32%" cy="24%" r="75%">
            <stop offset="0%" stopColor="#FFF9F0" />
            <stop offset="75%" stopColor="#F4E5D3" />
            <stop offset="100%" stopColor="#E9CFB6" />
          </radialGradient>
        </defs>

        <circle cx="210" cy="192" r="92" fill={`url(#${clipId}-surface)`} stroke="#B89677" strokeWidth="1.5" />
        <g clipPath={`url(#${clipId})`} className="faq-globe-grid">
          <path ref={landRef} className="faq-globe-land" d={INITIAL_GLOBE.land} />
          <path ref={gridRef} className="faq-globe-lines" d={INITIAL_GLOBE.grid} />
        </g>

        <g clipPath={`url(#${clipId})`}>
          <ellipse className="faq-globe-glint" cx="176" cy="132" rx="45" ry="13" />
        </g>

        <ellipse className="faq-globe-orbit" cx="210" cy="192" rx="108" ry="100" fill="none" stroke="#CB9670" strokeWidth="1.2" strokeDasharray="2 7" opacity=".72" />
        <circle className="faq-globe-star" cx="301" cy="137" r="3.5" />
        <circle className="faq-globe-star faq-globe-star--small" cx="121" cy="250" r="2.5" />

        {CREW.map((person, index) => {
          const crop = backtoBaseCrewArtwork.crops[person.kind];
          return (
            <g key={person.kind} className="faq-globe-person-motion" style={{ animationDelay: `-${index * 0.8}s` }} aria-hidden="true">
            <svg
              x={person.x}
              y={person.y}
              width={person.width}
              height={person.height}
              viewBox={`${crop.x} 0 ${crop.width} ${backtoBaseCrewArtwork.height}`}
              preserveAspectRatio="xMidYMax meet"
              overflow="hidden"
              className="faq-globe-person"
              aria-hidden="true"
            >
              <image
                href={backtoBaseCrewArtwork.src}
                width={backtoBaseCrewArtwork.width}
                height={backtoBaseCrewArtwork.height}
              />
            </svg>
            </g>
          );
        })}
      </svg>
      <figcaption className="faq-globe-caption">
        <span>Builders · creators · founders · community</span>
        <button type="button" onClick={() => setPaused((value) => !value)} className="faq-motion-toggle">
          {paused ? "Resume illustration motion" : "Pause illustration motion"}
        </button>
      </figcaption>

      <style>{`
        .faq-globe-scene { margin-top: 24px; width: 100%; max-width: 380px; }
        .faq-globe-art { display: block; width: 100%; height: auto; overflow: visible; }
        .faq-globe-grid ellipse, .faq-globe-grid path { fill: none; stroke: #BD9B7E; stroke-width: 1; opacity: .72; }
        .faq-globe-grid .faq-globe-land { fill: #8ca69a; stroke: #78978a; stroke-width: 1; opacity: .58; }
        .faq-globe-glint { fill: #fffaf3; opacity: .25; filter: blur(5px); pointer-events: none; animation: faq-globe-light 7s ease-in-out infinite alternate; }
        .faq-globe-orbit { animation: faq-globe-orbit 14s linear infinite; }
        .faq-globe-person-motion { animation: faq-person-float 4s ease-in-out infinite; }
        .faq-globe-star { fill: #E85B2A; transform-box: fill-box; transform-origin: center; animation: faq-star-twinkle 3.6s ease-in-out infinite; }
        .faq-globe-star--small { animation-delay: -1.8s; opacity: .68; }
        .faq-globe-caption { padding-top: 3px; color: #7A6251; font-size: 10px; font-weight: 700; letter-spacing: .12em; line-height: 1.5; text-align: center; text-transform: uppercase; }
        .faq-motion-toggle { display: block; margin: 4px auto 0; padding: 6px 8px; color: #76533e; font-size: 11px; font-weight: 500; letter-spacing: normal; text-transform: none; text-decoration: underline; text-underline-offset: 3px; }
        @keyframes faq-star-twinkle { 0%, 100% { opacity: .48; scale: .82; } 50% { opacity: 1; scale: 1.12; } }
        @keyframes faq-globe-light { from { transform: translateX(-12px); opacity: .18; } to { transform: translateX(32px); opacity: .38; } }
        @keyframes faq-globe-orbit { to { stroke-dashoffset: -90; } }
        @keyframes faq-person-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
        .faq-globe-scene:is([data-in-view="false"], [data-paused="true"]) :is(.faq-globe-star, .faq-globe-glint, .faq-globe-orbit, .faq-globe-person-motion) { animation-play-state: paused; }
        @media (max-width: 1023px) {
          .faq-globe-scene { max-width: 320px; margin-top: 16px; }
        }
        @media (max-width: 639px) {
          .faq-globe-scene { max-width: 260px; margin-top: 12px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .faq-globe-scene :is(.faq-globe-star, .faq-globe-glint, .faq-globe-orbit, .faq-globe-person-motion) { animation: none; }
          .faq-motion-toggle { display: none; }
        }
      `}</style>
    </figure>
  );
}
