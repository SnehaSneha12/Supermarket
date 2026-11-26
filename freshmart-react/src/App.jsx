import { useEffect, useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Intro from './components/Intro';
import ScrollUI from './components/ScrollUI';
import { Fruit3DDefs, BgBlobs } from './components/Fruit3D';
import Home from './pages/Home';
import { useCart } from './context/CartContext';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 80);
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

// placeholder until each page is built in the next steps
const Soon = ({ title }) => (
  <section className="wrap soon">
    <h1>{title}</h1>
    <p>This page is built in the next step.</p>
    <Link className="btn-primary" to="/">Back to home</Link>
  </section>
);

const later = [
  ['/shop', 'Shop'], ['/product/:id', 'Product details'], ['/cart', 'Basket'], ['/wishlist', 'Wishlist'],
  ['/checkout', 'Checkout'], ['/order-success', 'Order placed'], ['/orders', 'My orders'], ['/login', 'Login'],
  ['/signup', 'Sign up'], ['/forgot-password', 'Forgot password'], ['/profile', 'Profile'], ['/admin/*', 'Admin'],
];

function Toast() {
  const { toast } = useCart();
  return toast ? <div className="toast" role="status">{toast} added to basket</div> : null;
}

export default function App() {
  // the opening animation plays once per visit (per browser tab)
  const [intro, setIntro] = useState(
    () => !sessionStorage.getItem('fm-intro') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const done = () => { sessionStorage.setItem('fm-intro', '1'); setIntro(false); };
  useEffect(() => { document.body.style.overflow = intro ? 'hidden' : ''; }, [intro]);

  return (
    <div className={intro ? 'app' : 'app ready'}>
      <Fruit3DDefs />
      <BgBlobs />
      <ScrollUI />
      {intro && <Intro onDone={done} />}
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {later.map(([path, title]) => <Route key={path} path={path} element={<Soon title={title} />} />)}
        </Routes>
      </main>
      <Footer />
      <Toast />
    </div>
  );
}