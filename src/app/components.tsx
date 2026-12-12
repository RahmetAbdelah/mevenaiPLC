"use client";

import Link from "next/link";
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  ingredients: string[];
  sides: string[];
  options: string[];
};

export type CartItem = {
  lineId: string;
  dish: Dish;
  quantity: number;
  choices: Record<string, string>;
  instructions: string;
};

export const dishes: Dish[] = [
  { id: "doro", name: "Doro Wat", description: "Slow-simmered chicken in a rich, berbere-spiced onion sauce, served with a boiled egg.", price: 420, image: "photo-1547592180-85f173990554", category: "Traditional", ingredients: ["Free-range chicken", "Red onion", "Berbere", "Niter kibbeh", "Boiled egg"], sides: ["Injera"], options: ["Salt", "Oil", "Spice level"] },
  { id: "tibs", name: "Sizzling Tibs", description: "Tender beef sautéed with rosemary, onion, tomato and a touch of green chilli.", price: 490, image: "photo-1544025162-d76694265947", category: "Main Dishes", ingredients: ["Beef", "Red onion", "Tomato", "Rosemary", "Green chilli"], sides: ["Injera", "Ayib"], options: ["Salt", "Oil", "Green chilli"] },
  { id: "shiro", name: "Shiro", description: "Silky chickpea stew, gently spiced and finished with fragrant herbs.", price: 280, image: "photo-1547592180-85f173990554", category: "Vegetarian", ingredients: ["Chickpea flour", "Berbere", "Garlic", "Onion"], sides: ["Injera"], options: ["Salt", "Oil", "Spice level"] },
  { id: "misir", name: "Misir Wat", description: "Comforting red lentils simmered with berbere and slow-cooked onions.", price: 260, image: "photo-1512621776951-a57141f2eefd", category: "Vegetarian", ingredients: ["Red lentils", "Berbere", "Onion", "Garlic"], sides: ["Injera", "Gomen"], options: ["Salt", "Oil", "Spice level"] },
  { id: "kitfo", name: "Kitfo", description: "A cherished Gurage specialty of finely minced beef with mitmita and seasoned butter.", price: 520, image: "photo-1544025162-d76694265947", category: "Traditional", ingredients: ["Lean beef", "Mitmita", "Niter kibbeh", "Cardamom"], sides: ["Ayib", "Gomen"], options: ["Salt", "Mitmita", "Niter kibbeh"] },
  { id: "vegan", name: "Beyaynetu", description: "A colorful sampler of our favorite plant-based stews, served together on injera.", price: 350, image: "photo-1512621776951-a57141f2eefd", category: "Vegetarian", ingredients: ["Shiro", "Misir wat", "Gomen", "Atakilt"], sides: ["Injera"], options: ["Salt", "Oil", "Spice level"] },
  { id: "coffee", name: "Ethiopian Coffee", description: "Freshly roasted single-origin coffee, brewed with care and served traditionally.", price: 110, image: "photo-1495474472287-4d71bcdd2085", category: "Beverages", ingredients: ["Ethiopian coffee beans", "Water"], sides: ["Popcorn"], options: ["Sugar"] },
  { id: "tea", name: "Spiced Tea", description: "Black tea infused with warming spices and a little sunshine.", price: 80, image: "photo-1576092768241-dec231879fc3", category: "Beverages", ingredients: ["Black tea", "Cardamom", "Cinnamon"], sides: [], options: ["Sugar"] },
  { id: "baklava", name: "Honey Baklava", description: "Flaky, golden layers filled with nuts and kissed with honey.", price: 140, image: "photo-1519676867240-f03562e64548", category: "Desserts", ingredients: ["Pastry", "Walnuts", "Honey"], sides: [], options: ["Sugar"] },
];

type CartContextValue = {
  items: CartItem[];
  ready: boolean;
  addItem: (dish: Dish, quantity: number, choices: Record<string, string>, instructions: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used within CartProvider");
  return value;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem("abeba-cart");
        if (saved) setItems(JSON.parse(saved) as CartItem[]);
      } catch (error) {
        console.error("Could not restore the saved cart.", error);
      } finally {
        setReady(true);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    if (ready) window.localStorage.setItem("abeba-cart", JSON.stringify(items));
  }, [items, ready]);
  const value = useMemo<CartContextValue>(() => ({
    items, ready,
    addItem: (dish, quantity, choices, instructions) => setItems((current) => [...current, {
      lineId: `${dish.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      dish, quantity, choices, instructions,
    }]),
    updateQuantity: (lineId, quantity) => setItems((current) => current.map((item) => item.lineId === lineId ? { ...item, quantity: Math.max(1, quantity) } : item)),
    removeItem: (lineId) => setItems((current) => current.filter((item) => item.lineId !== lineId)),
    clearCart: () => setItems([]),
  }), [items, ready]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function money(value: number) {
  return `ETB ${value.toLocaleString("en-ET")}`;
}

export function Photo({ id, src, className = "", label }: { id?: string; src?: string; className?: string; label?: string }) {
  const imageUrl = src ?? `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;
  return <div role={label ? "img" : undefined} aria-label={label} className={`photo ${className}`} style={{ backgroundImage: `url("${imageUrl}")` }} />;
}

export function ButtonLink({ href, children, secondary = false, className = "" }: { href: string; children: ReactNode; secondary?: boolean; className?: string }) {
  return <Link className={`button ${secondary ? "button-outline" : ""} ${className}`} href={href}>{children}</Link>;
}

export function AppFrame({ children }: { children: ReactNode }) {
  const { items } = useCart();
  const [open, setOpen] = useState(false);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const links = [["Home", "/"], ["Menu", "/menu"], ["Shop", "/shop"], ["Coffee Exports", "/coffee"], ["About Us", "/about"]];
  return <>
    <header className="site-header">
      <div className="nav-wrap">
        <Link href="/" className="brand" aria-label="Abeba home"><span className="brand-mark">A</span><span>abeba<span className="brand-dot">.</span><small>ETHIOPIAN TABLE & TRADE</small></span></Link>
        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? "×" : "☰"}</button>
        <nav className={`nav-links ${open ? "nav-open" : ""}`} aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link className="cart-link" href="/cart" aria-label={`Cart, ${count} items`} onClick={() => setOpen(false)}>Cart <span className="cart-count">{count}</span></Link>
          <button className="signin-button" type="button" title="Sign in will be available soon">Sign In</button>
        </nav>
      </div>
    </header>
    <main>{children}</main>
    <Footer />
  </>;
}

export function Footer() {
  return <footer className="footer">
    <div className="footer-main">
      <div className="footer-brand"><Link href="/" className="brand brand-light"><span className="brand-mark">A</span><span>abeba<span className="brand-dot">.</span><small>ETHIOPIAN TABLE & TRADE</small></span></Link><p>A little piece of Ethiopia, shared with warmth. Gather around our table, discover our heritage, or take the taste of our highlands home.</p></div>
      <div><h4>Explore</h4><Link href="/menu">Our Menu</Link><Link href="/shop">Culture & Shop</Link><Link href="/coffee">Coffee Exports</Link><Link href="/about">Our Story</Link></div>
      <div><h4>Find Us</h4><p>Bole Road, Addis Ababa<br />Ethiopia</p><p>+251 911 234 567<br />hello@abeba.et</p></div>
      <div><h4>Opening Hours</h4><p>Mon – Sat&nbsp; 10:00 – 22:00<br />Sunday&nbsp; 12:00 – 21:00</p><p className="social-links"><a href="https://instagram.com" aria-label="Instagram">ig</a><a href="https://facebook.com" aria-label="Facebook">f</a><a href="https://linkedin.com" aria-label="LinkedIn">in</a></p></div>
    </div>
    <div className="footer-bottom"><span>© 2025 Abeba Ethiopian Table & Trade</span><span>Made with care in Addis Ababa <span aria-hidden="true">♥</span></span></div>
  </footer>;
}

export function SectionHeading({ eyebrow, title, text, centered = false }: { eyebrow: string; title: string; text?: string; centered?: boolean }) {
  return <div className={`section-heading ${centered ? "centered" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export function FoodCard({ dish, onOrder }: { dish: Dish; onOrder: (dish: Dish) => void }) {
  return <article className="food-card">
    <Photo id={dish.image} label={dish.name} className="food-photo" />
    <div className="food-card-body"><div className="food-title-row"><h3>{dish.name}</h3><span className="price">{money(dish.price)}</span></div><p>{dish.description}</p><button className="text-button" onClick={() => onOrder(dish)}>Order now <span aria-hidden="true">↗</span></button></div>
  </article>;
}

export function FeaturedDishes() {
  const [selected, setSelected] = useState<Dish | null>(null);
  return <>
    <div className="food-grid">{dishes.slice(0, 3).map((dish) => <FoodCard key={dish.id} dish={dish} onOrder={setSelected} />)}</div>
    <div className="section-more"><ButtonLink href="/menu" secondary>View full menu <span aria-hidden="true">→</span></ButtonLink></div>
    <OrderModal key={selected?.id ?? "closed"} dish={selected} close={() => setSelected(null)} />
  </>;
}

export function OrderModal({ dish, close }: { dish: Dish | null; close: () => void }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [instructions, setInstructions] = useState("");
  const [added, setAdded] = useState(false);
  if (!dish) return null;
  const add = () => { addItem(dish, quantity, choices, instructions); setAdded(true); };
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
    <section className="order-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button className="modal-close" onClick={close} aria-label="Close">×</button>
      <Photo id={dish.image} label={dish.name} className="modal-photo" />
      <div className="modal-content"><div className="food-title-row"><h2 id="modal-title">{dish.name}</h2><span className="price">{money(dish.price)}</span></div><p>{dish.description}</p>
        <div className="ingredient-groups"><div><h4>Main ingredients</h4><p>{dish.ingredients.join(" · ")}</p></div><div><h4>Served with</h4><p>{dish.sides.length ? dish.sides.join(" · ") : "Prepared fresh for you"}</p></div></div>
        <p className="portion-note">One generous individual portion · Prepared fresh to order</p>
        {dish.options.length > 0 && <div className="custom-options"><h4>Make it yours <span>Optional adjustments</span></h4>{dish.options.map((option) => <label key={option}>{option}<select value={choices[option] ?? "Normal"} onChange={(event) => setChoices({ ...choices, [option]: event.target.value })}><option>Normal</option><option>Less</option><option>None</option></select></label>)}</div>}
        <label className="field-label">Special instructions <textarea placeholder="Anything else we should know?" value={instructions} onChange={(event) => setInstructions(event.target.value)} rows={2} /></label>
        <div className="modal-actions"><div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>+</button></div><button className="button" onClick={add}>{added ? "Added to your table order ✓" : `Add to order · ${money(dish.price * quantity)}`}</button></div>
        <p className="dine-in-note">For guests ordering while dining in at our restaurant.</p>
      </div>
    </section>
  </div>;
}

export function PageHero({ eyebrow, title, text, image, compact = false }: { eyebrow: string; title: string; text: string; image: string; compact?: boolean }) {
  return <section className={`page-hero ${compact ? "page-hero-compact" : ""}`}><div className="page-hero-copy"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p></div><Photo id={image} className="page-hero-photo" /></section>;
}
