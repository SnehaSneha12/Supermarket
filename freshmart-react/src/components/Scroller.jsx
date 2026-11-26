import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* moving images: auto-scrolls, pauses on hover, arrows + drag/touch to scroll left and right.
   Pass the items twice (list + list) so the loop is seamless. */
export default function Scroller({ className = '', speed = 0.55, children }) {
  const ref = useRef(null);
  const pos = useRef(0), last = useRef(0), hover = useRef(false), busy = useRef(null);
  const drag = useRef({ d: false, x: 0, l: 0, m: false });

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf;
    const tick = () => {
      if (!hover.current && !busy.current && !drag.current.d) {
        const half = el.scrollWidth / 2;
        pos.current += speed;
        if (pos.current >= half) pos.current -= half;
        el.scrollLeft = pos.current;
        last.current = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  const onScroll = () => {
    const el = ref.current, half = el.scrollWidth / 2;
    if (el.scrollLeft >= half) el.scrollLeft -= half;
    if (Math.abs(el.scrollLeft - last.current) > 1.5) { pos.current = el.scrollLeft; last.current = el.scrollLeft; }
  };
  const by = (d) => {
    const el = ref.current, half = el.scrollWidth / 2;
    clearTimeout(busy.current);
    busy.current = setTimeout(() => { busy.current = null; }, 1200);
    if (d < 0 && el.scrollLeft < 360) { el.scrollLeft += half; pos.current = el.scrollLeft; last.current = el.scrollLeft; }
    el.scrollBy({ left: d * 360, behavior: 'smooth' });
  };

  return (
    <div className={`sc ${className}`} onMouseEnter={() => { hover.current = true; }} onMouseLeave={() => { hover.current = false; drag.current.d = false; }}>
      <button className="sc-btn sc-prev" aria-label="Scroll left" onClick={() => by(-1)}><ChevronLeft size={20} /></button>
      <div
        className="sc-view" ref={ref} onScroll={onScroll}
        onMouseDown={(e) => { drag.current = { d: true, x: e.clientX, l: ref.current.scrollLeft, m: false }; }}
        onMouseMove={(e) => { const d = drag.current; if (!d.d) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 5) d.m = true; ref.current.scrollLeft = d.l - dx; }}
        onMouseUp={() => { drag.current.d = false; pos.current = ref.current.scrollLeft; }}
        onClickCapture={(e) => { if (drag.current.m) { e.preventDefault(); e.stopPropagation(); drag.current.m = false; } }}
      >
        <div className="sc-track">{children}</div>
      </div>
      <button className="sc-btn sc-next" aria-label="Scroll right" onClick={() => by(1)}><ChevronRight size={20} /></button>
    </div>
  );
}