import { Link, NavLink } from 'react-router-dom';

const links = [
  { t: 'Home', to: '/', end: true },
  { t: 'Shop', to: '/shop' },
  { t: 'Offers', to: '/#offers', hash: true },
  { t: 'Our story', to: '/#story', hash: true },
];

export default function Navbar({ open, onNavigate }) {
  return (
    <nav className={open ? 'nav open' : 'nav'}>
      {links.map((l) =>
        l.hash ? (
          <Link key={l.t} to={l.to} onClick={onNavigate}>{l.t}</Link>
        ) : (
          <NavLink key={l.t} to={l.to} end={l.end} onClick={onNavigate}>{l.t}</NavLink>
        )
      )}
    </nav>
  );
}