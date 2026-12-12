"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { money, useCart } from "../components";

export default function CheckoutPage() {
  const { items, ready } = useCart();
  const router = useRouter();
  const [table, setTable] = useState("");
  const [name, setName] = useState("");
  const [instructions, setInstructions] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    const tableFromQr = new URLSearchParams(window.location.search).get("table");
    if (!tableFromQr) return;
    const frame = window.requestAnimationFrame(() => setTable(tableFromQr));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  const total = items.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!items.length) { setError("Your cart is empty. Add a dish before checkout."); return; }
    if (!table.trim()) { setError("Please enter your table number."); return; }
    sessionStorage.setItem("abeba-order-details", JSON.stringify({ table: table.trim(), name: name.trim(), instructions: instructions.trim() }));
    router.push("/payment");
  };
  if (!ready) return <section className="section"><div className="section-inner empty-state">Preparing your checkout…</div></section>;
  if (!items.length) return <section className="section"><div className="section-inner empty-cart"><h2>There’s nothing to check out yet.</h2><p>Choose your dishes from the menu first.</p><Link className="button" href="/menu">Browse the menu</Link></div></section>;
  return <section className="section"><div className="section-inner"><span className="eyebrow">Just a few details</span><h1 className="section-heading" style={{ color: "var(--forest)", marginTop: 7 }}>Checkout</h1><div className="checkout-layout"><form className="form-card" onSubmit={submit}><h2>Dining in at Abeba</h2><p className="form-hint">Please confirm your table number so our team can serve you. No delivery orders are accepted.</p><div className="form-field"><label htmlFor="table">Table number *</label><input id="table" required inputMode="numeric" placeholder="e.g. 12" value={table} onChange={(event) => setTable(event.target.value)} /><p className="form-hint">If you arrived via a table QR code, use the number printed on it.</p></div><div className="form-field"><label htmlFor="customer-name">Your name <span>(optional)</span></label><input id="customer-name" autoComplete="name" placeholder="Name for your order" value={name} onChange={(event) => setName(event.target.value)} /></div><div className="form-field"><label htmlFor="order-notes">Special instructions</label><textarea id="order-notes" rows={3} placeholder="Anything our team should know?" value={instructions} onChange={(event) => setInstructions(event.target.value)} /></div>{error && <p className="form-error" role="alert">{error}</p>}<button className="button" type="submit">Continue to payment <span aria-hidden="true">→</span></button></form><aside className="summary-card"><h3>Your order</h3>{items.map((item) => <div className="checkout-summary-item" key={item.lineId}><span>{item.quantity} × {item.dish.name}</span><b>{money(item.quantity * item.dish.price)}</b></div>)}<div className="summary-line summary-total"><span>Total</span><span>{money(total)}</span></div></aside></div></div></section>;
}
