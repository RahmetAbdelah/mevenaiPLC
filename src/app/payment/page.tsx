"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { money, useCart } from "../components";

export default function PaymentPage() {
  const { items, ready, clearCart } = useCart();
  const [method, setMethod] = useState("cashier");
  const [error, setError] = useState("");
  const router = useRouter();
  const total = items.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
  const confirm = () => {
    const raw = sessionStorage.getItem("abeba-order-details");
    if (!items.length || !raw) { setError("Your checkout session has expired. Please review your cart and try again."); return; }
    const details = JSON.parse(raw) as { table: string; name: string; instructions: string };
    const order = { ...details, items, total, method, reference: `AB-${Date.now().toString().slice(-7)}`, status: "Confirmed — please pay at the restaurant cashier" };
    sessionStorage.setItem("abeba-confirmed-order", JSON.stringify(order));
    clearCart();
    router.push("/confirmation");
  };
  if (!ready) return <section className="section"><div className="section-inner empty-state">Preparing payment…</div></section>;
  if (!items.length) return <section className="section"><div className="section-inner empty-state"><h2>No active order found.</h2><p>Return to the menu to start an in-restaurant order.</p><a className="button" href="/menu">Browse the menu</a></div></section>;
  return <section className="section"><div className="section-inner"><span className="eyebrow">Final step</span><h1 className="section-heading" style={{ color: "var(--forest)", marginTop: 7 }}>Payment</h1><div className="checkout-layout"><div className="form-card"><h2>Choose how you’ll pay</h2><p className="form-hint">We currently accept payment at the restaurant cashier only. Online payment options are not enabled.</p><div className="payment-options" style={{ marginTop: 18 }}><label className="payment-option"><input type="radio" name="payment" value="cashier" checked={method === "cashier"} onChange={(event) => setMethod(event.target.value)} /><span><b>Pay at the restaurant cashier</b><span>Settle your bill with our team while dining in.</span></span></label></div>{error && <p className="form-error" role="alert">{error}</p>}<button className="button" style={{ marginTop: 20 }} onClick={confirm}>Confirm in-restaurant order <span aria-hidden="true">→</span></button><p className="form-hint">Your order will be sent to the kitchen after confirmation. Payment is made at the cashier.</p></div><aside className="summary-card"><h3>Order summary</h3>{items.map((item) => <div className="checkout-summary-item" key={item.lineId}><span>{item.quantity} × {item.dish.name}</span><b>{money(item.quantity * item.dish.price)}</b></div>)}<div className="summary-line summary-total"><span>Total</span><span>{money(total)}</span></div></aside></div></div></section>;
}
