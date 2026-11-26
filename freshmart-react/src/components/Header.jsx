import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Menu, ShoppingBag, User, X } from 'lucide-react';
import Navbar from './Navbar';
import SearchBar from './SearchBar';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { ids } = useWishlist();

  return (
    <>
      <div className="announcement">
        Fresh picks, happy days. Free delivery over ₹499 · Delivered within 24 hours · Easy returns
        <Link to="/shop">Shop now</Link>
      </div>
      <header className="header">
        <div className="header-in wrap">
          <Link to="/" className="brand">
            <img src="/logo/logo.png" alt="Freshmart logo" width="50" height="50" />
            <span>fresh<em>mart</em><small>GOOD FOOD. GOOD MOOD.</small></span>
          </Link>
          <Navbar open={open} onNavigate={() => setOpen(false)} />
          <div className="header-actions">
            <SearchBar />
            <Link className="icon-btn" to="/wishlist" aria-label="Wishlist"><Heart size={19} />{ids.length > 0 && <i>{ids.length}</i>}</Link>
            <Link className="icon-btn" to="/cart" aria-label="Basket"><ShoppingBag size={19} />{count > 0 && <i>{count}</i>}</Link>
            <Link className="icon-btn" to="/login" aria-label="Account"><User size={19} /></Link>
            <button className="icon-btn menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
      </header>
    </>
  );
}