"use client";
import { use, useState } from "react";
import Image from "next/image";
import { useRouter, notFound } from "next/navigation";
import Icon from "@/components/Icon";
import ProductCard from "@/components/ProductCard";
import { getProduct, products, pkr } from "@/lib/data";
import { useStore } from "@/lib/store";

const reviews = [
  ["Ayesha K.", "Absolutely stunning. The gold finish is even richer in person and delivery was flawless."],
  ["Omar R.", "Heavy, solid and crystal clear. Transformed our entrance hall."],
  ["Sana M.", "Worth every rupee. Packaging felt like unboxing jewellery."],
];

export default function Product({ params }) {
  const { id } = use(params);
  const p = getProduct(id);
  const r = useRouter();
  const { wish, toggleWish, addToCart, notify } = useStore();
  const [size, setSize] = useState(1);
  const [fin, setFin] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("details");
  if (!p) notFound();
  const saved = wish.includes(p.id);
  const price = p.price + size * 9000;

  const share = async () => {
    try { if (navigator.share) await navigator.share({ title: p.name, url: location.href }); else { await navigator.clipboard.writeText(location.href); notify("Link copied"); } } catch {}
  };

  return (
    <>
      <div className="pd-wrap">
      <div className="pd-media">
        <Image src={p.img} alt={p.name} fill priority sizes="480px" />
        <div className="pd-float">
          <button className="icon-btn" onClick={() => r.back()} aria-label="Back"><Icon name="back" /></button>
          <div className="group">
            <button className="icon-btn" onClick={share} aria-label="Share"><Icon name="share" size={20} /></button>
            <button className="icon-btn" style={{ color: saved ? "var(--danger)" : undefined }} onClick={() => toggleWish(p.id)} aria-label="Save"><Icon name="heart" size={20} fill={saved ? "currentColor" : "none"} /></button>
          </div>
        </div>
      </div>

      <div className="pd-sheet">
        <div className="grabber" />
        <span className="eyebrow">{p.category} Mirror</span>
        <h1 className="pd-title">{p.name}</h1>
        <div className="pd-meta">
          <span className="rating" style={{ color: "var(--ivory)", fontSize: 14 }}><Icon name="star" size={14} fill="currentColor" sw={0} /> {p.rating}</span>
          <span>({p.reviews} reviews)</span>
          <span style={{ color: "var(--success)" }}>● In stock</span>
        </div>
        <div className="pd-price">
          <strong className="gold-text">{pkr(price)}</strong>
          {p.oldPrice && <s>{pkr(p.oldPrice + size * 9000)}</s>}
        </div>

        <div className="opt-label">FRAME FINISH <em>{p.finishes[fin].name}</em></div>
        <div className="swatches">
          {p.finishes.map((f, k) => <button key={f.name} className={`swatch ${k === fin ? "on" : ""}`} onClick={() => setFin(k)} aria-label={f.name}><span style={{ background: f.hex }} /></button>)}
        </div>

        <div className="opt-label">SIZE <em>{p.sizes[size]}</em></div>
        <div className="sizes">
          {p.sizes.map((s, k) => <button key={s} className={`size ${k === size ? "on" : ""}`} onClick={() => setSize(k)}>{s}</button>)}
        </div>

        <div className="tabs" role="tablist">
          {["details", "specs", "reviews"].map((t) => <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t[0].toUpperCase() + t.slice(1)}</button>)}
        </div>
        <div className="tab-body">
          {tab === "details" && <p>{p.desc}</p>}
          {tab === "specs" && [["Glass", "5mm silver-backed, beveled"], ["Frame", "Hand-finished solid wood"], ["Finish", p.finishes[fin].name], ["Dimensions", p.sizes[size]], ["Warranty", "10 years"], ["Delivery", "3–5 days, white-glove"]].map(([a, b]) => <div key={a} className="spec"><span>{a}</span><span>{b}</span></div>)}
          {tab === "reviews" && reviews.map(([n, t]) => <div key={n} className="review"><b>{n}</b> <span className="rating"><Icon name="star" size={12} fill="currentColor" sw={0} /> 5.0</span><p style={{ marginTop: 6 }}>{t}</p></div>)}
        </div>

        <div className="sec-head" style={{ marginTop: 12 }}><h2 className="h2">You may also love</h2></div>
        <div className="hscroll">{products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 5).map((x) => <ProductCard key={x.id} p={x} />)}</div>

      <div className="buybar">
        <div className="stepper">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease"><Icon name="minus" size={18} /></button>
          <span>{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} aria-label="Increase"><Icon name="plus" size={18} /></button>
        </div>
        <button className="btn btn-gold" style={{ flex: 1 }} onClick={() => addToCart(p.id, p.sizes[size], p.finishes[fin].name, qty)}>
          <Icon name="bag" size={20} /> Add · {pkr(price * qty)}
        </button>
      </div>
      </div>
      </div>
    </>
  );
}
