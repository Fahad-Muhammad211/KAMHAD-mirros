"use client";
import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Icon from "@/components/Icon";
import TopBar from "@/components/TopBar";
import { pkr } from "@/lib/data";
import { useStore, SHIPPING } from "@/lib/store";

const FLOW = ["Placed", "Confirmed", "Shipped", "Delivered"];
const PAYL = { cod: "Cash on Delivery", bank: "Bank Transfer", wallet: "JazzCash / EasyPaisa" };

export default function Order({ params }) {
  const { id } = use(params);
  const fresh = useSearchParams().get("new");
  const { ready, orders } = useStore();
  const o = orders.find((x) => x.id === id);
  if (!ready) return <TopBar title="Order" />;
  if (!o) return (<><TopBar title="Order" /><div className="empty"><h2 className="h2">Order not found</h2><Link href="/" className="btn btn-gold">Go Home</Link></div></>);
  const at = FLOW.indexOf(o.status);

  return (
    <>
      <TopBar title="Order Details" />
      <div className="order-wrap">
        {fresh && (
          <div className="success">
            <div className="ring"><Icon name="check" size={44} sw={2.4} /></div>
            <h2 className="h2">Thank you, {o.info.name.split(" ")[0]}!</h2>
            <p className="muted">Your order has been placed. Our concierge will call <b>{o.info.phone}</b> shortly to confirm delivery.</p>
          </div>
        )}
        <section className="panel">
          <div className="sec-head" style={{ marginBottom: 6 }}><div><span className="eyebrow">Order number</span><h2 className="h2">#{o.id}</h2></div><span className="muted">{new Date(o.date).toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" })}</span></div>
          <ol className="track">
            {FLOW.map((s, i) => <li key={s} className={i <= at ? "on" : ""}><span />{s}</li>)}
          </ol>
        </section>
        <section className="panel">
          <span className="eyebrow">Items</span>
          {o.items.map((x) => (
            <div key={x.key} className="mini-line">
              <div className="mini-thumb"><Image src={x.img} alt="" fill sizes="56px" /></div>
              <span className="grow"><b>{x.name}</b><small>{x.finish} · {x.size} · ×{x.qty}</small></span>
              <strong>{pkr(x.unit * x.qty)}</strong>
            </div>
          ))}
          <div className="sum-row" style={{ marginTop: 10 }}><span>Subtotal</span><span>{pkr(o.sub)}</span></div>
          {o.disc > 0 && <div className="sum-row" style={{ color: "var(--success)" }}><span>Discount ({o.promo})</span><span>− {pkr(o.disc)}</span></div>}
          <div className="sum-row"><span>Delivery</span><span>{o.fee ? pkr(o.fee) : "Free"}</span></div>
          <div className="sum-row total"><span>Total</span><span className="gold-text">{pkr(o.total)}</span></div>
        </section>
        <section className="panel">
          <span className="eyebrow">Delivery</span>
          <p style={{ margin: "6px 0 12px" }}><b>{o.info.name}</b><br />{o.info.address}{o.info.area && `, ${o.info.area}`}, {o.info.city}<br />{o.info.phone}{o.info.email && ` · ${o.info.email}`}</p>
          <div className="sum-row"><span>Method</span><span>{SHIPPING[o.info.shipping].label}</span></div>
          <div className="sum-row"><span>Payment</span><span>{PAYL[o.info.payment]}</span></div>
          {o.info.notes && <div className="sum-row"><span>Notes</span><span>{o.info.notes}</span></div>}
        </section>
        <div className="actions no-print">
          <button className="btn btn-ghost" onClick={() => window.print()}>Print Receipt</button>
          <Link href="/shop" className="btn btn-gold">Continue Shopping</Link>
        </div>
      </div>
    </>
  );
}
