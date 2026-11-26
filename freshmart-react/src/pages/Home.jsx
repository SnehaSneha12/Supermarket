import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Heart, Leaf, Plus, RotateCcw,
  Search, ShieldCheck, ShoppingBag, Snowflake, Sprout, Star, Truck,
} from 'lucide-react';
import { slides, categories } from '../data/categories';
import { products, deals, IMG, photo, salePrice } from '../data/products';
import { useCart } from '../context/CartContext';
import CategoryCard from '../components/CategoryCard';
import ProductCard, { SmartImg } from '../components/ProductCard';
import Scroller from '../components/Scroller';
import { Deco } from '../components/Fruit3D';
import { useReveal, useScene3D, useTilt3D } from '../hooks/effects';

const ticker = ['Free delivery over ₹499', 'Up to 25% off today', 'Fresh milk every morning', 'Snack time deals', 'Farm to door in 24 hours', 'Buy a combo, save more'];

/* headings: each word flips in one after another */
const W = ({ t }) => t.split(' ').map((w, i) => <React.Fragment key={i}><span className="w" style={{ '--w': i }}>{w}</span>{' '}</React.Fragment>);

/* decorative 3D fruits that float in the blank side margins of wide screens */
const GUT = [['l', 'apple', 5], ['r', 'leaf', 9], ['l', 'orange', 16], ['r', 'tomato', 24], ['l', 'berry', 33], ['r', 'lemon', 41],
  ['l', 'carrot', 50], ['r', 'avocado', 58], ['l', 'apple', 66], ['r', 'berry', 74], ['l', 'leaf', 82], ['r', 'orange', 90]];
const Gutters = () => GUT.map(([side, kind, top], n) => (
  <Deco key={n} kind={kind} size={88 + (n % 3) * 8} dp={16 + (n % 4) * 3} rot={(n % 2 ? 1 : -1) * (8 + n * 3)} cls={`gut gut-${side}`} style={{ top: `${top}%` }} />
));

/* ---------- ingredient / fresh-picks panel: opens for every category and for the two video glasses ---------- */
const PANELS = {
  green: { eyebrow: 'WHAT’S INSIDE', name: 'Green Zest Cooler', tag: 'Cold pressed · lightly sweet', photo: 'Green tea', buy: 'Coconut water', shop: ['Fruits', 'Drinks'],
    text: 'A cool, crisp blend of leafy greens, tart lemon and fresh apple, lifted with coconut water and served over ice.',
    items: [['Spinach', 'Spinach', 'A handful of leaves', 'Iron and folate'], ['Lemon', 'Lemonade', 'Juice of 1 lemon', 'Vitamin C and zing'],
      ['Green apple', 'Red apples', '1 whole apple', 'Fibre and natural sweetness'], ['Coconut water', 'Coconut water', '200 ml', 'Potassium and electrolytes'], ['Grapes', 'Grapes', 'A small bunch', 'Gentle natural sugar']] },
  orange: { eyebrow: 'WHAT’S INSIDE', name: 'Sunrise Orange Pulp', tag: 'Cold pressed · pulpy and golden', photo: 'Orange juice', buy: 'Orange juice', shop: ['Fruits', 'Drinks'],
    text: 'Sweet oranges pressed with ripe mango and carrot for a thick, golden glass, finished with a squeeze of lemon.',
    items: [['Oranges', 'Oranges', '3 ripe oranges', 'Vitamin C'], ['Mango', 'Mango', '1 ripe mango', 'Vitamins A and C'],
      ['Carrots', 'Carrots', '1 medium carrot', 'Beta-carotene'], ['Banana', 'Bananas', '1 small banana', 'Potassium and body'], ['Lemon', 'Lemonade', 'A squeeze', 'Bright, tangy finish']] },
  Fruits: { eyebrow: 'FRESH PICKS', name: 'The Fruit Basket', tag: 'Seasonal · juicy · hand-picked', photo: 'Red apples', shop: ['Fruits'],
    text: 'Chosen for sweetness at the orchard and packed the same day. These are the fruits our shoppers reach for first.',
    items: [['Red apples', 'Red apples', 'Crisp and sweet', 'Fibre'], ['Strawberries', 'Strawberries', 'Farm berries', 'Vitamin C'], ['Oranges', 'Oranges', 'Juicy and tangy', 'Vitamin C'],
      ['Bananas', 'Bananas', 'Ripe and creamy', 'Potassium'], ['Mango', 'Mango', 'Sweet and fragrant', 'Vitamins A and C']] },
  Vegetables: { eyebrow: 'FRESH PICKS', name: 'The Veggie Crate', tag: 'Harvested at dawn · washed and packed', photo: 'Broccoli', shop: ['Vegetables'],
    text: 'Crunchy, colourful vegetables from partner farms, ready for stir-fries, salads, soups and everything in between.',
    items: [['Broccoli', 'Broccoli', 'Crisp green florets', 'Fibre and vitamin K'], ['Carrots', 'Carrots', 'Sweet and crunchy', 'Beta-carotene'], ['Tomatoes', 'Tomatoes', 'Ripe and juicy', 'Lycopene'],
      ['Spinach', 'Spinach', 'Tender leaves', 'Iron and folate'], ['Capsicum', 'Capsicum', 'Bright and crunchy', 'Vitamin C']] },
  Dairy: { eyebrow: 'FRESH PICKS', name: 'The Dairy Shelf', tag: 'Creamy · pure · kept cold', photo: 'Cheese', shop: ['Dairy'],
    text: 'Butter, cheese, paneer and curd from small dairy farms, kept in a cold chain all the way to your fridge.',
    items: [['Cheese', 'Cheese', 'Aged and creamy', 'Calcium'], ['Butter', 'Butter', 'Rich and golden', 'Great for baking'], ['Eggs', 'Eggs', 'Farm fresh', 'Protein'],
      ['Yogurt', 'Yogurt', 'Thick and smooth', 'Live cultures'], ['Paneer', 'Paneer', 'Soft and fresh', 'Protein']] },
  Milk: { eyebrow: 'FRESH PICKS', name: 'The Milk Fridge', tag: 'Farm, oat, almond and soy', photo: 'Full cream milk', shop: ['Milk'],
    text: 'Creamy farm milk plus plant milks for every diet and every cup of coffee, delivered chilled and early.',
    items: [['Full cream milk', 'Full cream milk', 'Farm fresh', 'Calcium'], ['Almond milk', 'Almond milk', 'Light and nutty', 'Lactose-free'], ['Oat milk', 'Oat milk', 'Smooth and mild', 'Plant based'],
      ['Soy milk', 'Soy milk', 'Creamy and rich', 'Plant protein'], ['Buttermilk', 'Buttermilk', 'Cool and tangy', 'Refreshing']] },
  Snacks: { eyebrow: 'FRESH PICKS', name: 'The Snack Box', tag: 'Crunchy · tasty · snack o’clock', photo: 'Potato chips', shop: ['Snacks'],
    text: 'Crunchy chips, roasted nuts and dark chocolate for movie nights, tiffin boxes and midnight cravings.',
    items: [['Potato chips', 'Potato chips', 'Crisp and salty', 'Party favourite'], ['Popcorn', 'Popcorn', 'Light and airy', 'Whole grain'], ['Nachos', 'Nachos', 'Crunchy corn', 'Great with dips'],
      ['Mixed nuts', 'Mixed nuts', 'Roasted and salted', 'Healthy fats'], ['Dark chocolate', 'Dark chocolate', 'Rich cocoa', 'Treat time']] },
  Bakery: { eyebrow: 'FRESH PICKS', name: 'The Bakery Tray', tag: 'Warm · golden · baked this morning', photo: 'Sourdough', shop: ['Bakery'],
    text: 'Sourdough, croissants, bagels and cookies baked in small batches every morning and delivered before breakfast.',
    items: [['Sourdough', 'Sourdough', 'Slow fermented', 'Crusty and soft'], ['Croissant', 'Croissant', 'Flaky layers', 'Buttery'], ['Baguette', 'Baguette', 'Crisp crust', 'French style'],
      ['Bagels', 'Bagels', 'Chewy and dense', 'Breakfast ready'], ['Cupcakes', 'Cupcakes', 'Soft and sweet', 'Party treat']] },
  Drinks: { eyebrow: 'WHAT’S INSIDE', name: 'Fresh Juice Ingredients', tag: 'Cold pressed · real fruit · little sugar', photo: 'Orange juice', buy: 'Orange juice', shop: ['Fruits', 'Drinks'],
    text: 'Our juices start with real fruit and greens. These are the ingredients behind the glass.',
    items: [['Oranges', 'Oranges', 'Pressed fresh', 'Vitamin C'], ['Lemon', 'Lemonade', 'A tangy squeeze', 'Zing'], ['Coconut water', 'Coconut water', 'Tender coconut', 'Electrolytes'],
      ['Mango', 'Mango', 'Ripe and sweet', 'Vitamins A and C'], ['Spinach', 'Spinach', 'For green blends', 'Iron and folate']] },
};

function JuicePanel({ which, tabs, setWhich, onClose }) {
  const { add } = useCart();
  const j = PANELS[which];
  const prod = j.buy ? products.find((p) => p.name === j.buy) : products.find((p) => p.category === which);
  const tone = which === 'orange' ? 'orange' : which === 'Bakery' || which === 'Snacks' ? 'warm' : which === 'Milk' ? 'blue' : which === 'Dairy' ? 'cream' : 'green';
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="jp-back" onClick={onClose}>
      <div className={`jp jp-${tone}`} key={which} role="dialog" aria-modal="true" aria-label={j.name} onClick={(e) => e.stopPropagation()}>
        <button className="jp-x" aria-label="Close" onClick={onClose}>×</button>
        <div className="jp-top">
          <div className="jp-glass"><SmartImg src={photo(IMG[j.photo], 600)} alt={j.name} /><i /></div>
          <div className="jp-head">
            <div className="jp-tabs">
              {tabs.map(([k, label]) => <button key={k} className={which === k ? 'on' : ''} onClick={() => setWhich(k)}>{label}</button>)}
            </div>
            <span className="eyebrow">{j.eyebrow}</span>
            <h3>{j.name}</h3>
            <small>{j.tag}</small>
            <p>{j.text}</p>
          </div>
        </div>
        <div className="jp-grid">
          {j.items.map(([n, img, qty, why], k) => (
            <div key={n} className="jp-item" style={{ '--k': k }}>
              <div className="jp-ph"><SmartImg src={photo(IMG[img], 360)} alt={n} /></div>
              <b>{n}</b><small>{qty}</small><em>{why}</em>
            </div>
          ))}
        </div>
        <div className="jp-foot">
          {prod && <button className="btn-add" onClick={() => add(prod)}>Add {prod.name} · ₹{salePrice(prod)} <Plus size={14} /></button>}
          {j.shop.map((c) => <Link key={c} to={`/shop?category=${c}`} onClick={onClose}>Shop {c.toLowerCase()} <ArrowRight size={14} /></Link>)}
        </div>
      </div>
    </div>
  );
}

function Benefits() {
  const items = [
    [Truck, 'Quick doorstep delivery', 'Order today and get your groceries within 24 hours, with live order updates.'],
    [Leaf, 'Farm-fresh goodness', 'Every fruit, vegetable and loaf is hand-checked before it is packed.'],
    [ShieldCheck, 'Better for the planet', 'Recyclable packaging and fewer plastic bags, wherever we can.'],
    [Heart, 'Love it or we fix it', 'Not happy with something? Tell us and we will replace it or refund you.'],
  ];
  return (
    <section className="benefits wrap">
      {items.map(([Icon, t, d], k) => (
        <div key={t} className="reveal" style={{ '--i': k }}><span className="benefit-icon"><Icon size={20} /></span><p><b>{t}</b><small>{d}</small></p></div>
      ))}
    </section>
  );
}

/* ---------- cinematic scenes: one full-screen scene per category (fruits, vegetables, milk, drinks ...) ---------- */
const LEAVES = Array.from({ length: 18 }, (_, n) => ({ x: (n * 37 + 5) % 100, s: 16 + ((n * 13) % 30), d: 8 + ((n * 5) % 8), t: -((n * 1.7) % 12), r: (n * 47) % 360, o: 0.55 + ((n * 7) % 5) / 12 }));
const DISC = [['24%', '7%', 118], ['70%', '5%', 92], ['88%', '40%', 128], ['5%', '50%', 138]];
function Scenes() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [open, setOpen] = useState(null);
  const [vidBad, setVidBad] = useState(false);
  const [wide, setWide] = useState(typeof window === 'undefined' ? true : window.innerWidth >= 1100);
  const box = useRef(null);
  const s = slides[i];
  const useVid = s.key === 'Drinks' && !vidBad && wide;
  const paused = hold || !!open;
  useEffect(() => {
    const r = () => setWide(window.innerWidth >= 1100);
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 5200);
    return () => clearInterval(t);
  }, [paused, i]);
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    box.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    box.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const words = [...s.title[0].split('. ').map((w) => w.replace(/\.$/, '') + '.'), s.title[1]];
  const tabs = slides.map((x) => [x.key, x.key]);
  const glassTabs = [['green', 'Green cooler'], ['orange', 'Orange pulp']];
  const tap = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(s.key); } };
  return (
    <section className="scenes wrap section">
      <div className="scene-box" ref={box} style={{ '--bg': s.theme.bg, '--deep': s.theme.deep, '--acc': s.theme.accent, '--mx': 0, '--my': 0 }}
        onMouseMove={move} onMouseEnter={() => setHold(true)} onMouseLeave={() => { setHold(false); box.current.style.setProperty('--mx', 0); box.current.style.setProperty('--my', 0); }}>
        <div className="scene" key={i}>
          {useVid ? (
            <>
              <video className="sc-video" autoPlay muted loop playsInline preload="auto" poster="/videos/hero-juice.jpg" onError={() => setVidBad(true)}>
                <source src="/videos/hero-juice.mp4" type="video/mp4" />
              </video>
              <h1 className="sr-only">Chilled. Zesty. Cold pressed. Fresh juices from Freshmart.</h1>
              <button className="vh-hot vh-g" aria-label="See what is inside the green cooler" onClick={() => setOpen('green')}><span className="vh-dot"><i />Tap · ingredients</span></button>
              <button className="vh-hot vh-o" aria-label="See what is inside the orange pulp juice" onClick={() => setOpen('orange')}><span className="vh-dot"><i />Tap · ingredients</span></button>
            </>
          ) : (
            <>
              <div className="sc-sky" />
              <div className="sc-floor" />
              <div className="sc-arc" />
              {LEAVES.map((l, n) => (
                <i key={n} className="lf" style={{ '--x': `${l.x}%`, '--s': `${l.s}px`, '--d': `${l.d}s`, '--t': `${l.t}s`, '--r': `${l.r}deg`, '--o': l.o }} />
              ))}
              <i className="lf big lb1" /><i className="lf big lb2" /><i className="lf big lb3" />
              <div className="sc-eyebrow">{s.eyebrow}</div>
              <div className="sc-card sc-a" role="button" tabIndex={0} aria-label={`See what is inside ${s.key}`} onClick={() => setOpen(s.key)} onKeyDown={tap}>
                <div><SmartImg src={photo(IMG[s.items[0]], 700)} alt={s.items[0]} /></div><b>{s.items[0]}</b><span className="sc-tap"><i />Tap</span>
              </div>
              <div className="sc-card sc-b" role="button" tabIndex={0} aria-label={`See what is inside ${s.key}`} onClick={() => setOpen(s.key)} onKeyDown={tap}>
                <div><SmartImg src={photo(IMG[s.items[1]], 700)} alt={s.items[1]} /></div><b>{s.items[1]}</b><span className="sc-tap"><i />Tap</span>
              </div>
              <h1 className="sc-title">{words.map((w, n) => <span key={n} className={n === 0 ? 'sm' : w.length > 14 ? 'md' : ''} style={{ '--n': n }}>{w}</span>)}</h1>
              {DISC.map(([x, y, z], n) => (
                <button key={n} className="sc-disc" style={{ left: x, top: y, '--z': `${z}px`, '--n': n }} aria-label={`See ${s.items[n + 2]} and more`} onClick={() => setOpen(s.key)}>
                  <SmartImg src={photo(IMG[s.items[n + 2]], 400)} alt={s.items[n + 2]} /><small>{s.items[n + 2]}</small>
                </button>
              ))}
            </>
          )}
          <div className={useVid ? 'sc-actions vid' : 'sc-actions'}>
            <Link className="sc-cta" to={`/shop?category=${s.key}`}>{s.cta} <ArrowRight size={16} /></Link>
            {!useVid && <button className="sc-info" onClick={() => setOpen(s.key)}>See what’s inside</button>}
            {useVid && <span className="vh-hint">Tap a glass to see the juice ingredients and fruits</span>}
          </div>
        </div>
        <div className="sc-tabs">
          {slides.map((x, k) => <button key={x.key} className={k === i ? 'on' : ''} onClick={() => setI(k)}>{x.key}</button>)}
        </div>
        <span className="sc-bar"><i key={`${i}-${paused}`} style={{ animationPlayState: paused ? 'paused' : 'running' }} /></span>
      </div>
      {open && <JuicePanel which={open} tabs={open === 'green' || open === 'orange' ? glassTabs : tabs} setWhich={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

/* ---------- 3D rotating photo carousel: drag, spin, step with arrows ---------- */
function Carousel3D() {
  const ringRef = useRef(null);
  const st = useRef({ ang: 0, vel: 0, drag: false, x: 0, moved: false, hover: false, target: null });
  const [active, setActive] = useState(0);
  const step = 360 / categories.length;

  useEffect(() => {
    const el = ringRef.current;
    const slow = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf, last = -1;
    const tick = () => {
      const s = st.current;
      if (!s.drag) {
        if (s.target !== null) { s.ang += (s.target - s.ang) * 0.12; if (Math.abs(s.target - s.ang) < 0.05) s.target = null; }
        else { if (!s.hover && !slow) s.ang -= 0.14; s.ang += s.vel; s.vel *= 0.94; }
      }
      el.style.transform = `translateZ(calc(var(--R) * -1)) rotateX(-6deg) rotateY(${s.ang.toFixed(2)}deg)`;
      const n = ((Math.round(-s.ang / step) % categories.length) + categories.length) % categories.length;
      if (n !== last) { last = n; setActive(n); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [step]);

  const go = (d) => { const s = st.current; s.vel = 0; s.target = Math.round(s.ang / step) * step - d * step; };
  const down = (e) => { const s = st.current; s.drag = true; s.moved = false; s.x = e.clientX; s.vel = 0; s.target = null; };
  const move = (e) => { const s = st.current; if (!s.drag) return; const dx = e.clientX - s.x; if (Math.abs(dx) > 4) s.moved = true; s.x = e.clientX; s.ang += dx * 0.35; s.vel = dx * 0.35; };
  const up = () => { st.current.drag = false; };
  const c = categories[active];

  return (
    <section className="cyl section">
      <div className="wrap sec-head reveal">
        <div>
          <span className="eyebrow">SPIN THROUGH THE AISLES</span>
          <h2><W t="Seven aisles," /><br /><em><W t="one big spin." /></em></h2>
          <p>Hover to pause the carousel, then tap any photo to jump straight to that aisle. Prefer to take control? Drag the ring with your mouse or finger, or use the arrows to step through one aisle at a time.</p>
          <p className="cyl-sub">From juicy seasonal fruit and crisp farm vegetables to creamy dairy, chilled milk, crunchy snacks, warm bakery bread and cold-pressed drinks, every aisle is stocked fresh each morning and checked by hand before it reaches your basket.</p>
          <div className="cyl-chips"><span>7 fresh aisles</span><span>Hand-picked daily</span><span>Cold-chain delivery</span><span>Fresh in 24 hours</span></div>
        </div>
      </div>
      <div className="cyl-stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={() => { up(); st.current.hover = false; }}
        onPointerEnter={() => { st.current.hover = true; }}>
        <div className="cyl-ring" ref={ringRef}>
          {categories.map((c2, k) => (
            <Link key={c2.name} className={`cyl-card ${k === active ? 'front' : ''}`} to={`/shop?category=${c2.name}`} draggable="false"
              onClickCapture={(e) => { if (st.current.moved) { e.preventDefault(); e.stopPropagation(); st.current.moved = false; } }}
              style={{ '--k': k, '--tone': c2.tone }}>
              <SmartImg src={c2.image} alt={c2.name} />
              <div><h3>{c2.name}</h3><small>{c2.sub}</small></div>
            </Link>
          ))}
        </div>
        <div className="cyl-floor" />
      </div>
      <div className="wrap cyl-ctrl">
        <button aria-label="Previous aisle" onClick={() => go(-1)}><ChevronLeft size={18} /></button>
        <div className="cyl-now" key={active}><small>NOW SHOWING · {String(active + 1).padStart(2, '0')} / {String(categories.length).padStart(2, '0')}</small><b>{c.name}</b><span>{c.sub}</span></div>
        <button aria-label="Next aisle" onClick={() => go(1)}><ChevronRight size={18} /></button>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="section" id="categories">
      <div className="wrap sec-head reveal">
        <div>
          <span className="eyebrow">GOODNESS IN EVERY AISLE</span>
          <h2><W t="Find your kind" /><br /><W t="of" /><em><W t="fresh." /></em></h2>
          <p>Seven aisles of fresh fruit, vegetables, dairy, milk, snacks, bakery and drinks. Pick an aisle to see everything we have in it today.</p>
        </div>
        <Deco kind="avocado" size={116} dp={26} rot={-10} style={{ left: '52%', top: '-14px' }} />
        <Deco kind="leaf" size={76} dp={36} rot={24} style={{ left: '70%', top: '55%' }} />
        <Link className="round-link" to="/shop">Explore all <ArrowUpRight size={16} /></Link>
      </div>
      <div className="wrap">
        <Scroller className="cat-sc">
          {[...categories, ...categories].map((c, k) => <CategoryCard key={c.name + k} c={c} />)}
        </Scroller>
      </div>
    </section>
  );
}

/* ---------- why freshmart: 3D flip cards ---------- */
const why = [
  [Sprout, 'Farm sourced', 'We buy straight from local farmers and pay them fairly, so produce reaches you within hours of picking.'],
  [Snowflake, 'Cold-chain care', 'Milk, dairy and fresh produce stay chilled from the farm gate to your fridge in our cold vans.'],
  [ShieldCheck, 'Hand-checked', 'Every item is checked by hand before it is packed. If it is not perfect, it does not leave our store.'],
  [RotateCcw, 'Easy returns', 'Not happy? Tell us within 24 hours and we will replace it or refund you, no questions asked.'],
];
/* draggable 3D cube: six faces, auto-spins, drag to rotate with inertia */
const cubeFaces = [['Fruits', 'Red apples'], ['Vegetables', 'Broccoli'], ['Dairy', 'Cheese'], ['Milk', 'Full cream milk'], ['Bakery', 'Croissant'], ['Drinks', 'Orange juice']];
function FreshCube() {
  const ref = useRef(null);
  const s = useRef({ x: -18, y: 0, vx: 0, vy: 0, drag: false, px: 0, py: 0, hover: false });
  useEffect(() => {
    const el = ref.current; let raf;
    const slow = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick = () => {
      const t = s.current;
      if (!t.drag) { if (!t.hover && !slow) t.y += 0.35; t.x += t.vx; t.y += t.vy; t.vx *= 0.94; t.vy *= 0.94; }
      el.style.transform = `rotateX(${t.x.toFixed(1)}deg) rotateY(${t.y.toFixed(1)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const down = (e) => { const t = s.current; t.drag = true; t.px = e.clientX; t.py = e.clientY; t.vx = t.vy = 0; e.currentTarget.setPointerCapture?.(e.pointerId); };
  const move = (e) => { const t = s.current; if (!t.drag) return; const dx = e.clientX - t.px, dy = e.clientY - t.py; t.px = e.clientX; t.py = e.clientY; t.y += dx * 0.5; t.x -= dy * 0.5; t.vy = dx * 0.5; t.vx = -dy * 0.5; };
  return (
    <div className="cube-wrap" onPointerDown={down} onPointerMove={move} onPointerUp={() => { s.current.drag = false; }}
      onPointerEnter={() => { s.current.hover = true; }} onPointerLeave={() => { s.current.drag = false; s.current.hover = false; }}>
      <div className="cube" ref={ref}>
        {cubeFaces.map(([n, img], k) => (
          <div key={n} className={`cube-face f${k}`}><SmartImg src={photo(IMG[img], 500)} alt={n} /><b>{n}</b></div>
        ))}
      </div>
      <i className="cube-shadow" />
      <small className="cube-hint">Drag the cube to spin it</small>
    </div>
  );
}

/* four promises, each one a small 3D card: tilts under the mouse, floats, flips to show details */
function PromiseCard({ Icon, t, sub, d, k }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    const st = ref.current.style;
    st.setProperty('--tx', `${(-y * 16).toFixed(1)}deg`); st.setProperty('--ty', `${(x * 20).toFixed(1)}deg`);
  };
  const leave = () => { ref.current.style.setProperty('--tx', '0deg'); ref.current.style.setProperty('--ty', '0deg'); };
  return (
    <div className="flip reveal" style={{ '--i': k }} tabIndex={0} onMouseMove={move} onMouseLeave={leave} onClick={(e) => e.currentTarget.classList.toggle('on')}>
      <div className="flip-tilt" ref={ref}>
        <div className="flip-in">
          <div className="flip-front"><em>{k + 1}</em><span><Icon size={26} /></span><h3>{t}</h3><small>{sub}</small></div>
          <div className="flip-back"><h3>{t}</h3><p>{d}</p></div>
        </div>
        <i className="flip-glow" />
      </div>
    </div>
  );
}

const promiseSub = ['Picked at dawn', 'Chilled in transit', 'Checked by hand', 'Easy replacement'];
function Why() {
  return (
    <section className="why wrap section">
      <div className="sec-head reveal">
        <div>
          <span className="eyebrow">WHY FRESHMART</span>
          <h2><W t="Four promises," /><br /><em><W t="every order." /></em></h2>
          <p>Hover or tap a card to see how we keep every basket fresh, safe and on time. Behind each promise is a simple routine: we buy straight from farms, keep everything chilled, check every item by hand and stand behind your order if anything is not right.</p>
          <p className="cyl-sub">Good food should arrive tasting the way it did when it was picked. That is why our farm partners, cold vans and packing team work to one rule: if we would not serve it at our own table, it does not go in your basket.</p>
        </div>
        <FreshCube />
      </div>
      <div className="flip-grid">
        {why.map(([Icon, t, d], k) => <PromiseCard key={t} Icon={Icon} t={t} sub={promiseSub[k]} d={d} k={k} />)}
      </div>
    </section>
  );
}

function Countdown() {
  const [t, setT] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setT(Date.now()), 1000); return () => clearInterval(id); }, []);
  const end = new Date(t); end.setHours(23, 59, 59, 999);
  const sec = Math.max(0, Math.floor((end - t) / 1000));
  const u = [Math.floor(sec / 3600), Math.floor((sec % 3600) / 60), sec % 60];
  return <span className="cd">{['h', 'm', 's'].map((l, k) => <span key={l}><b>{String(u[k]).padStart(2, '0')}</b>{l}</span>)}</span>;
}

function Offers() {
  const { add } = useCart();
  return (
    <section className="offers section" id="offers">
      <div className="wrap">
        <div className="mega reveal">
          <div className="mega-copy">
            <span className="mega-pill">WEEKEND FRESH SALE</span>
            <h2>Up to <em>25% off</em><br />fruits, milk &amp; snacks</h2>
            <p>Hand-picked bundles at prices that make your basket smile. Offers are valid today only, while stocks last.</p>
            <div className="mega-timer"><small>Deals end in</small><Countdown /></div>
            <Link className="btn-yellow" to="/shop">Shop all offers <ArrowUpRight size={17} /></Link>
          </div>
          <div className="mega-art">
            <div className="mega-blob" />
            <div className="mega-img"><SmartImg src={photo(IMG['Strawberries'], 900)} alt="Fresh strawberries on offer" /></div>
            <div className="mega-badge"><b>25%</b><small>OFF</small></div>
          </div>
        </div>
        <div className="sec-head reveal">
          <div><h2><W t="Bundle up." /><em><W t="Save more." /></em></h2></div>
          <Deco kind="lemon" size={100} dp={24} rot={-12} style={{ left: '46%', top: '-30px' }} />
          <span className="hint">Use the arrows or drag to scroll</span>
        </div>
      </div>
      <Scroller className="deal-sc" speed={0.6}>
        {[...deals, ...deals].map((d, k) => {
          const pct = Math.round(((d.mrp - d.price) / d.mrp) * 100);
          return (
            <article className="deal-card" key={d.id + k} aria-hidden={k >= deals.length} style={{ '--dbg': d.bg, '--ddeep': d.deep }}>
              <div className="deal-photos">
                <span className="deal-pct">{pct}%<small>OFF</small></span>
                {d.imgs.map((n, j) => <div key={n} className={`deal-ph ph-${j}`}><SmartImg src={photo(IMG[n], 320)} alt={n} /></div>)}
              </div>
              <div className="deal-body">
                <h3>{d.title}</h3><p>{d.desc}</p>
                <div className="deal-bottom">
                  <div><b>₹{d.price}</b><s>₹{d.mrp}</s><em>You save ₹{d.mrp - d.price}</em></div>
                  <button tabIndex={k >= deals.length ? -1 : 0}
                    onClick={() => add({ id: `deal-${d.id}`, name: d.title, detail: d.desc, price: d.price, image: photo(IMG[d.imgs[0]], 300) })}>
                    Add deal <Plus size={14} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </Scroller>
    </section>
  );
}

function Featured() {
  const [cat, setCat] = useState('All');
  const tabsRef = useRef(null);
  const tabs = ['All', ...categories.map((c) => c.name)];
  const list = products.filter((p) => cat === 'All' || p.category === cat).slice(0, 8);
  const scrollTabs = (d) => tabsRef.current.scrollBy({ left: d * 180, behavior: 'smooth' });

  return (
    <section className="featured wrap section" id="shop">
      <div className="sec-head reveal">
        <div>
          <span className="eyebrow">STRAIGHT FROM THE GOOD STUFF</span>
          <h2><W t="Fresh picks," /><em><W t="just for you." /></em></h2>
          <p>Every product here is sourced fresh, priced fairly and checked before it leaves our store. Tap the heart to save a favourite, or add to your basket in one tap.</p>
        </div>
        <div className="tabs-sc">
          <button className="arrow-btn" aria-label="Scroll tabs left" onClick={() => scrollTabs(-1)}><ChevronLeft size={16} /></button>
          <div className="tabs" ref={tabsRef}>
            {tabs.map((t) => <button key={t} className={cat === t ? 'active' : ''} onClick={() => setCat(t)}>{t}</button>)}
          </div>
          <button className="arrow-btn" aria-label="Scroll tabs right" onClick={() => scrollTabs(1)}><ChevronRight size={16} /></button>
        </div>
      </div>
      <div className="product-grid reveal">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      <div className="center"><Link className="btn-primary" to="/shop">Browse all products <ArrowUpRight size={17} /></Link></div>
    </section>
  );
}

/* ---------- stats band with count-up numbers ---------- */
function CountUp({ to, suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const run = (t) => {
        const p = Math.min((t - t0) / 1600, 1);
        setV(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(run);
      };
      requestAnimationFrame(run);
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <b ref={ref}>{v.toFixed(decimals)}{suffix}</b>;
}
function Stats() {
  const items = [[12, 'k+', 'Happy homes', 0], [24, 'h', 'Farm to doorstep', 0], [100, '%', 'Fresh promise', 0], [4.9, '', 'Average rating', 1]];
  return (
    <section className="stats-band">
      <svg className="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40C240 90 480 0 720 40s480 40 720-10V80H0z" /></svg>
      <div className="wrap stats">
        {items.map(([to, suf, label, dec], k) => (
          <div className="stat reveal" style={{ '--i': k }} key={label}><CountUp to={to} suffix={suf} decimals={dec} /><span>{label}</span></div>
        ))}
      </div>
    </section>
  );
}

/* ---------- how it works ---------- */
const steps = [
  [Search, 'Choose your fresh', 'Browse seven aisles of fruit, vegetables, dairy, milk, snacks and bakery, then add what you love.'],
  [ShoppingBag, 'Pay your way', 'Check out with UPI, cards, net banking or cash on delivery, and follow your order live.'],
  [Truck, 'Doorstep in 24 hours', 'We pick, pack and chill your order, and our rider brings it straight to your door.'],
];
function How() {
  return (
    <section className="how wrap section">
      <div className="sec-head reveal">
        <div>
          <span className="eyebrow">HOW IT WORKS</span>
          <h2><W t="Fresh in" /><em><W t="three easy steps." /></em></h2>
        </div>
      </div>
      <div className="how-grid">
        {steps.map(([Icon, t, d], k) => (
          <div className="how-step reveal" style={{ '--i': k }} key={t}>
            <div className="how-ico"><Icon size={34} /><em>{k + 1}</em></div>
            <h3>{t}</h3><p>{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- reviews (moving, scrollable) ---------- */
const reviews = [
  ['Ananya R.', 'The strawberries were sweet and the milk arrived properly chilled. Delivery was earlier than promised.'],
  ['Rahul M.', 'Vegetables look like they were picked this morning. The packaging is neat and has hardly any plastic.'],
  ['Meera S.', 'Sourdough and croissants every weekend now. Still warm when it reaches us, and the kids love it.'],
  ['Kiran P.', 'Great offers on combos. The breakfast bundle saves me money and I do not have to think about it.'],
  ['Sneha D.', 'One item was not perfect and support replaced it within hours. That is why I keep ordering.'],
  ['Arjun V.', 'Oat milk and snacks for the whole week, delivered next morning. Simple, fast and fresh.'],
];
function Reviews() {
  return (
    <section className="reviews section">
      <div className="wrap sec-head reveal">
        <div>
          <span className="eyebrow">LOVED BY HAPPY HOMES</span>
          <h2><W t="Kind words" /><em><W t="from our family." /></em></h2>
        </div>
      </div>
      <div className="wrap">
        <Scroller className="rev-sc" speed={0.45}>
          {[...reviews, ...reviews].map(([n, t], k) => (
            <article className="review-card" key={n + k} aria-hidden={k >= reviews.length}>
              <div className="stars">{[...Array(5)].map((_, j) => <Star key={j} size={15} fill="currentColor" />)}</div>
              <p>{t}</p>
              <footer><i>{n.charAt(0)}</i>{n}</footer>
            </article>
          ))}
        </Scroller>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="story section" id="story">
      <div className="wrap story-in reveal">
        <div className="story-leaf"><Leaf size={44} /><span>GROWN<br />WITH LOVE</span></div>
        <div>
          <span className="eyebrow">ROOTED IN FRESHNESS</span>
          <h2>Good food has a<br /><em>feel-good story.</em></h2>
          <p>We believe the best things are simple: honest ingredients, happy farms and people who care about what they eat. That is the Freshmart way.</p>
          <p>We work directly with local farmers and dairies, pay them fairly, and pack every order within hours of picking. Our cold-chain vans keep milk and produce chilled from the farm gate to your door.</p>
        </div>
        <div className="story-stat"><b>24<i>h</i></b><strong>From farm to you</strong><small>Carefully sourced, quickly delivered.</small></div>
      </div>
    </section>
  );
}

function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="wrap news reveal">
      <div>
        <span className="eyebrow">A LITTLE FRESHNESS IN YOUR INBOX</span>
        <h2>Good things grow <em>here.</em></h2>
        <p>Get seasonal picks, early access to offers, easy recipes and feel-good inspiration every week. No spam, and you can unsubscribe whenever you like.</p>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
        {done ? <b className="thanks">Thanks! You are on the list.</b> : (
          <><input type="email" required placeholder="Your email address" aria-label="Email address" /><button className="btn-primary">Join the family</button></>
        )}
      </form>
    </section>
  );
}

export default function Home() {
  useReveal();
  useScene3D();
  useTilt3D();
  return (
    <div className="home-page">
      <Gutters />
      <Scenes />
      <div className="ribbon" aria-hidden="true">
        <div>{[0, 1].map((k) => ticker.map((t) => <span key={k + t}>• {t}</span>))}</div>
      </div>
      <Benefits />
      <Categories />
      <Carousel3D />
      <Why />
      <Offers />
      <Featured />
      <Stats />
      <How />
      <Reviews />
      <Story />
      <Newsletter />
    </div>
  );
}