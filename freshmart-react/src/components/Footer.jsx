import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div>
          <Link to="/" className="brand">
            <img src="/logo/logo.png" alt="Freshmart logo" width="56" height="56" />
            <span>fresh<em>mart</em><small>GOOD FOOD. GOOD MOOD.</small></span>
          </Link>
          <p>Fresh fruit, vegetables, dairy, milk, snacks and bakery, delivered from trusted farms to your door within 24 hours. We pick, pack and chill every order with care.</p>
        </div>
        <div>
          <b>Explore</b>
          <Link to="/">Home</Link><Link to="/shop">Shop all</Link><Link to="/#offers">Today's offers</Link><Link to="/wishlist">Wishlist</Link>
        </div>
        <div>
          <b>Help &amp; support</b>
          <Link to="/orders">Track your order</Link><Link to="/profile">My account</Link><Link to="/login">Login</Link><Link to="/signup">Create account</Link>
        </div>
        <div>
          <b>Stay in touch</b>
          <span className="fc"><MapPin size={14} /> 12 Green Market Road, Your City</span>
          <span className="fc"><Phone size={14} /> +91 98765 43210</span>
          <span className="fc"><Mail size={14} /> hello@freshmart.in</span>
          <span className="fc"><Clock size={14} /> Open daily, 6 AM – 10 PM</span>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 Freshmart. All good things reserved.</span>
        <span>We accept UPI · Cards · Net banking · Cash on delivery</span>
      </div>
    </footer>
  );
}