import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SmartImg } from './ProductCard';

export default function CategoryCard({ c }) {
  return (
    <Link className="category-card" to={`/shop?category=${c.name}`} style={{ '--tone': c.tone }}>
      <SmartImg src={c.image} alt={c.name} />
      <div><h3>{c.name}</h3><small>{c.sub}</small></div>
      <span className="cc-arrow"><ArrowUpRight size={16} /></span>
    </Link>
  );
}