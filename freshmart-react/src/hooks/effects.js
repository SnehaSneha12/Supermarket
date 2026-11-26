import { useEffect } from 'react';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* adds .in to every .reveal element when it scrolls into view */
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: '0px 0px -4% 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* mouse + scroll driven 3D motion for every .deco fruit and [data-par] blob */
export function useScene3D() {
  useEffect(() => {
    if (reduced()) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const frame = () => {
      raf = 0;
      cx += (tx - cx) * 0.1; cy += (ty - cy) * 0.1;
      const vh = window.innerHeight;
      document.querySelectorAll('.deco').forEach((el) => {
        if (!el.offsetWidth) return;
        const r = el.getBoundingClientRect();
        if (r.bottom < -300 || r.top > vh + 300) return;
        const dp = +el.dataset.dp || 24, rot = +el.dataset.rot || 0;
        const t = (r.top + r.height / 2 - vh / 2) / vh;
        el.firstChild.style.transform = `translate3d(${(cx * dp).toFixed(1)}px,${(cy * dp * 0.7 - t * dp * 1.1).toFixed(1)}px,0) rotateY(${(cx * 28).toFixed(1)}deg) rotateX(${(-cy * 22).toFixed(1)}deg) rotateZ(${(rot + t * 35).toFixed(1)}deg)`;
      });
      document.querySelectorAll('[data-par]').forEach((el) => {
        const k = +el.dataset.par;
        el.style.transform = `translate3d(${(cx * k).toFixed(1)}px,${(cy * k).toFixed(1)}px,0)`;
      });
      if (Math.abs(tx - cx) > 0.003 || Math.abs(ty - cy) > 0.003) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const move = (e) => { tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; kick(); };
    addEventListener('mousemove', move, { passive: true });
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', kick);
    kick();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('mousemove', move); removeEventListener('scroll', kick); removeEventListener('resize', kick);
    };
  }, []);
}

/* cards tilt in 3D under the mouse */
export function useTilt3D() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches || reduced()) return;
    const SEL = '.product-card,.deal-card,.stat,.review-card,.category-card';
    let cur = null;
    const reset = (el) => { if (el) { el.style.transform = ''; el.style.transition = ''; } };
    const move = (e) => {
      const el = e.target.closest && e.target.closest(SEL);
      if (cur && cur !== el) { reset(cur); cur = null; }
      if (!el) return;
      if (el.classList.contains('reveal') && !el.classList.contains('in')) return;
      cur = el;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transition = 'transform .12s ease-out';
      el.style.transform = `perspective(800px) rotateX(${(-y * 9).toFixed(1)}deg) rotateY(${(x * 11).toFixed(1)}deg) translateY(-6px) scale(1.02)`;
    };
    const leave = () => { reset(cur); cur = null; };
    addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    return () => { removeEventListener('mousemove', move); document.removeEventListener('mouseleave', leave); };
  }, []);
}