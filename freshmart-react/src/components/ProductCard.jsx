import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { salePrice } from '../data/products';

/* image with a safe fallback: if the photo fails, show a soft shimmer block (never a letter or emoji) */
export function SmartImg({ src, alt = '', className }) {
  const [bad, setBad] = useState(false);
  if (!src || bad) return <span className={`img-fallback ${className || ''}`} role="img" aria-label={alt}><i /></span>;
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setBad(true)} />;
}
export default function ProductCard({ p }) {
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  return (
    <article className="product-card">
      <Link to={`/product/${p.id}`} className="pc-photo">
        <SmartImg src={p.image} alt={p.name} />
        <span className={p.off ? 'pc-tag sale' : 'pc-tag'}>{p.off ? `${p.off}% OFF` : 'FRESH PICK'}</span>
      </Link>
      <button className={has(p.id) ? 'pc-heart on' : 'pc-heart'} aria-label="Toggle wishlist" onClick={() => toggle(p.id)}>
        <Heart size={17} />
      </button>
      <div className="pc-body">
        <div className="pc-meta"><span>{p.category}</span><span><Star size={12} /> {p.rating}</span></div>
        <h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
        <p>{p.desc}</p>
        <div className="pc-foot">
          <div>
            <b>₹{salePrice(p)}{p.off > 0 && <s>₹{p.price}</s>}</b>
            <small>{p.detail}</small>
          </div>
          <button className="btn-add" onClick={() => add(p)}>Add <Plus size={14} /></button>
        </div>
      </div>
    </article>
  );
}
