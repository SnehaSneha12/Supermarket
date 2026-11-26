import { createContext, useContext, useEffect, useState } from 'react';

const WishlistContext = createContext(null);
export const useWishlist = () => useContext(WishlistContext);

const load = () => { try { return JSON.parse(localStorage.getItem('fm-wish')) || []; } catch { return []; } };

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(load);
  useEffect(() => { localStorage.setItem('fm-wish', JSON.stringify(ids)); }, [ids]);

  const toggle = (id) => setIds((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
  const has = (id) => ids.includes(id);

  return <WishlistContext.Provider value={{ ids, toggle, has }}>{children}</WishlistContext.Provider>;
}