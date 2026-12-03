"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import TopBar from "@/components/TopBar";
import { pkr } from "@/lib/data";
import { useStore, lineItems, totals } from "@/lib/store";

export default function Cart() {
  const { cart, setQty, promo, applyPromo, setPromo } = useStore();
  const [code, setCode] = useState("");
  const items = lineItems(cart);
  const t = totals(cart, promo);

  if (!items.length)
    return (<><TopBar title="My Bag" /><div className="empty"><div className="empty-ic"><Icon name="bag" size={36} /></div><h2 className="h2">Your bag is empty</h2><p>Find a piece that reflects your style.</p><Link href="/shop" className="btn btn-gold">Start Shopping</Link></div></>);

  return (
    <>
      <TopBar title="My Bag" right={<span className="muted">{items.length} items</span>} />
      <div className="cart-wrap">
        <div className="list" style={{ paddingTop: 16 }}>
          {items.map((x) => (
            <div key={x.key} className="cart-item">
              <Link href={`/product/${x.id}`} className="thumb"><Image src={x.p.img} alt={x.p.name} fill sizes="120px" /></Link>
              <div className="ci-body">
                <span className="ci-title">{x.p.name}</span>
                <span className="ci-opt">{x.finish} · {x.size}</span>
                <div className="ci-row">
                  <strong className="price">{pkr(x.unit * x.qty)}</strong>
                  <div className="stepper sm">
                    <button onClick={() => setQty(x.key, x.qty - 1)} aria-label="Decrease"><Icon name={x.qty === 1 ? "close" : "minus"} size={14} /></button>
                    <span>{x.qty}</span>
                    <button onClick={() => setQty(x.key, x.qty + 1)} aria-label="Increase"><Icon name="plus" size={14} /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="summary">
          {promo ? (
            <div className="promo-on"><Icon name="check" size={16} /> <b>{promo}</b> applied<button onClick={() => setPromo("")}>Remove</button></div>
          ) : (
            <form className="coupon" onSubmit={(e) => { e.preventDefault(); if (applyPromo(code)) setCode(""); }}>
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code (try ELITE15)" aria-label="Promo code" />
              <button className="btn btn-ghost">Apply</button>
            </form>
          )}
          <div className="sum-row"><span>Subtotal</span><span>{pkr(t.sub)}</span></div>
          {t.disc > 0 && <div className="sum-row" style={{ color: "var(--success)" }}><span>Discount</span><span>− {pkr(t.disc)}</span></div>}
          <div className="sum-row"><span>Delivery</span><span>Calculated at checkout</span></div>
          <div className="sum-row total"><span>Total</span><span className="gold-text">{pkr(t.total)}</span></div>
          <Link href="/checkout" className="btn btn-gold btn-block" style={{ marginTop: 16 }}>Proceed to Checkout <Icon name="arrow" size={18} /></Link>
          <p className="secure"><Icon name="shield" size={14} /> Secure checkout · Cash on delivery available</p>
        </div>
      </div>
    </>
  );
}
