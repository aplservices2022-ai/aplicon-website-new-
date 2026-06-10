import { useEffect, useRef, useState } from "react";
import { STATS_ITEMS } from "../data";

export default function StatsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [counts, setCounts] = useState<number[]>(STATS_ITEMS.map(() => 0));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
        }
      },
      { threshold: 0.25 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [hasTriggered]);

  useEffect(() => {
    if (!hasTriggered) return;

    const duration = 2000; // 2 seconds animation
    const frameRate = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameRate);
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      
      const nextCounts = STATS_ITEMS.map((item) => {
        // Ease out quadratic calculation: f(t) = t * (2 - t)
        const t = frame / totalFrames;
        const easeT = t * (2 - t);
        const currentVal = Math.round(easeT * item.target);
        return currentVal >= item.target ? item.target : currentVal;
      });

      setCounts(nextCounts);

      if (frame >= totalFrames) {
        clearInterval(timer);
        setCounts(STATS_ITEMS.map((item) => item.target));
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, [hasTriggered]);

  return (
    <section 
      ref={containerRef} 
      id="stats-counter" 
      className="py-20 bg-slate-50 relative overflow-hidden border-y border-slate-200"
    >
      {/* Background radial glow */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto w-10/12 h-44 bg-[#f97316]/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <div className="grid grid-cols-2 max-w-3xl mx-auto gap-8 sm:gap-16 md:gap-24">
          {STATS_ITEMS.map((item, index) => (
            <div 
              key={item.id} 
              className="text-center group p-4 border border-transparent hover:border-slate-200/60 hover:bg-white/80 rounded transition-all duration-300"
            >
              {/* Stat quantity */}
              <div className="font-rajdhani text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-slate-800 mb-2 selection:bg-orange-600">
                <span className="text-[#f97316]">
                  {counts[index]}
                </span>
                <span className="text-[#f97316]">
                  {item.suffix.substring(0, 1) === "+" ? "+" : ""}
                </span>
                <span className="text-xl sm:text-2xl font-semibold text-slate-700 ml-1 font-rajdhani uppercase">
                  {item.suffix.replace("+", "").trim()}
                </span>
              </div>
              
              {/* Divider accent */}
              <div className="h-0.5 w-10 bg-slate-200 mx-auto mb-3 group-hover:w-16 group-hover:bg-[#f97316] transition-all" />

              {/* Title label */}
              <p className="font-sans text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wider group-hover:text-slate-900 transition-all">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
