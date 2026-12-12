"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CartItem, money } from "../components";

type ConfirmedOrder = {
  table: string;
  name: string;
  instructions: string;
  items: CartItem[];
  total: number;
  method: string;
  reference: string;
  status: string;
};

export default function ConfirmationPage() {
  const [order, setOrder] = useState<ConfirmedOrder | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = sessionStorage.getItem("abeba-confirmed-order");
        if (saved) setOrder(JSON.parse(saved) as ConfirmedOrder);
      } catch (error) {
        console.error("Could not load the order confirmation.", error);
      } finally {
        setReady(true);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);
  if (!ready) return <section className="section"><div className="section-inner empty-state">Loading your confirmation…</div></section>;
  if (!order) return <section className="section"><div className="section-inner empty-state"><h2>No recent order to show.</h2><p>Start a new order from the menu when you’re at the restaurant.</p><Link className="button" href="/menu">Explore the menu</Link></div></section>;
  return <section className="section"><article className="confirmation"><div className="success-mark" aria-hidden="true">✓</div><span className="eyebrow">We’ll take it from here</span><h1>Your order is confirmed.</h1><p>Thanks{order.name ? `, ${order.name}` : ""}. Our team will prepare your order for table {order.table}.</p><div className="reference">Order reference · {order.reference}</div><div className="confirmation-details"><h3>Order details</h3><p><strong>Table:</strong> {order.table}</p><p><strong>Status:</strong> {order.status}</p><p><strong>Payment:</strong> {order.method === "cashier" ? "Pay at restaurant cashier" : order.method}</p>{order.items.map((item) => <div className="checkout-summary-item" key={item.lineId}><span>{item.quantity} × {item.dish.name}{Object.entries(item.choices).filter(([, value]) => value !== "Normal").map(([key, value]) => ` · ${key}: ${value}`).join("")}</span><b>{money(item.quantity * item.dish.price)}</b>{item.instructions && <span className="cart-details">Note: {item.instructions}</span>}</div>)}{order.instructions && <p><strong>Table instructions:</strong> {order.instructions}</p>}<div className="summary-line summary-total"><span>Total</span><span>{money(order.total)}</span></div></div><Link className="button" href="/menu" style={{ marginTop: 24 }}>Back to the menu</Link></article></section>;
}
