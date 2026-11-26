import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { products } from '../data/products';

export default function SearchBar() {
  const [q, setQ] = useState('');
  const [focus, setFocus] = useState(false);
  const navigate = useNavigate();
  const hits = q.trim() ? products.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 5) : [];

  const submit = (e) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`);
    setFocus(false);
  };

  return (
    <form className="searchbar" onSubmit={submit} role="search">
      <Search size={17} />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setTimeout(() => setFocus(false), 150)}
        placeholder="Search fresh food..."
        aria-label="Search products"
      />
      {focus && hits.length > 0 && (
        <ul className="sb-list">
          {hits.map((p) => (
            <li key={p.id}><Link to={`/product/${p.id}`} onClick={() => setQ('')}>{p.name}</Link></li>
          ))}
        </ul>
      )}
    </form>
  );
}