/* Photo-based floating decorations (no emoji / cartoon art). Real food photos in glossy 3D orbs. */
import { useState } from 'react';
import { IMG, photo } from '../data/products';

/* kind -> which product photo to show */
const KIND = {
  apple: 'Red apples', orange: 'Oranges', lemon: 'Lemonade', tomato: 'Tomatoes', berry: 'Blueberries',
  strawberry: 'Strawberries', leaf: 'Spinach', avocado: 'Avocado', carrot: 'Carrots', milk: 'Full cream milk',
  cheese: 'Cheese', croissant: 'Croissant', juice: 'Orange juice', cookie: 'Cookies', popcorn: 'Popcorn',
};

/* kept so App.jsx keeps working (the old SVG gradients are not needed any more) */
export function Fruit3DDefs() { return null; }

export function Fruit({ kind, className = '', style }) {
  const [bad, setBad] = useState(false);
  const id = IMG[KIND[kind] || 'Spinach'];
  return (
    <span className={`photo-orb ${bad ? 'no-photo' : ''} ${className}`} style={style} aria-hidden="true">
      {!bad && <img src={photo(id, 300)} alt="" draggable="false" loading="lazy" onError={() => setBad(true)} />}
      <i className="orb-shine" />
    </span>
  );
}

const spin = (e) =>
  e.currentTarget.animate(
    [{ transform: 'rotateY(0deg) scale(1)' }, { transform: 'rotateY(360deg) scale(1.25)' }, { transform: 'rotateY(360deg) scale(1)' }],
    { duration: 900, easing: 'ease-out' }
  );

/* interactive floating photo: tilts with the mouse, moves with scroll, spins when clicked */
export function Deco({ kind, size = 100, dp = 24, rot = 0, cls = '', style }) {
  return (
    <span className={`deco ${cls}`} style={{ '--s': `${size}px`, ...style }} data-dp={dp} data-rot={rot} aria-hidden="true">
      <span className="deco-obj"><span className="deco-hit" onClick={spin}><Fruit kind={kind} /></span></span>
    </span>
  );
}

/* blurred 3D background: slow aurora, soft blobs and glossy spheres */
export const BgBlobs = () => (
  <div className="bg-blobs" aria-hidden="true">
    <div className="aurora" />
    <span className="bb1" data-par="28"><i /></span>
    <span className="bb2" data-par="-22"><i /></span>
    <span className="bb3" data-par="16"><i /></span>
    <span className="bb4" data-par="-34"><i /></span>
    <span className="sph s1" data-par="-44"><em /></span>
    <span className="sph s2" data-par="36"><em /></span>
    <span className="sph s3" data-par="-26"><em /></span>
    <span className="sph s4" data-par="50"><em /></span>
  </div>
);
