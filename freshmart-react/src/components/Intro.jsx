
import { useEffect, useState } from 'react';
import { Fruit } from './Fruit3D';

const fruits = [
  ['orange', 'f1'], ['leaf', 'f2'], ['apple', 'f3'], ['lemon', 'f4'],
  ['berry', 'f5'], ['avocado', 'f6'], ['tomato', 'f7'], ['carrot', 'f8'],
];

/* opening animation: logo + letters + floating fruits, then the curtain opens */
export default function Intro({ onDone }) {
  const [out, setOut] = useState(false);
  useEffect(() => {
    const a = setTimeout(() => setOut(true), 2700);
    const b = setTimeout(onDone, 3600);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [onDone]);
  const skip = () => { setOut(true); setTimeout(onDone, 700); };

  return (
    <div className={out ? 'intro out' : 'intro'} role="dialog" aria-label="Welcome to Freshmart">
      <div className="intro-panel left" />
      <div className="intro-panel right" />
      <div className="intro-fruits">
        {fruits.map(([k, c], i) => (
          <Fruit key={c} kind={k} className={`intro-fruit ${c}`} style={{ animationDelay: `${0.2 + i * 0.12}s, ${i * 0.4}s` }} />
        ))}
      </div>
      <div className="intro-core">
        <div className="intro-logo">
          <span className="ring r1" /><span className="ring r2" />
          <img src="/logo/logo.png" alt="Freshmart logo" />
        </div>
        <h1 className="intro-word" aria-label="freshmart">
          {'freshmart'.split('').map((c, i) => <span key={i} style={{ '--i': i }} className={i > 4 ? 'g' : ''}>{c}</span>)}
        </h1>
        <p>GOOD FOOD. GOOD MOOD.</p>
        <div className="intro-bar"><i /></div>
      </div>
      <button className="intro-skip" onClick={skip}>Skip</button>
    </div>
  );
}