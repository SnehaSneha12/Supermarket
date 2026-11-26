import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/* thin scroll-progress bar at the top + back-to-top button */
export default function ScrollUI() {
  const bar = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
      setShow(window.scrollY > 700);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <div className="progress"><i ref={bar} /></div>
      <button className={show ? 'to-top show' : 'to-top'} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={18} /></button>
    </>
  );
}