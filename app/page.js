"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";

const slides = [
  { img: "/banners/living-room-gold-mirror.jpg", pos: "72% 45%", eyebrow: "The Residence Collection", title: "Reflect\nTimeless Elegance", cat: "Wall" },
  { img: "/banners/ornate-gold-mirror.jpg", pos: "50% 30%", eyebrow: "Gilded Heritage Series", title: "Gilded\nMasterpieces", cat: "Standing" },
];

export default function Home() {
  const [i, setI] = useState(0);
  const [q, setQ] = useState("");
  const r = useRouter();
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % slides.length), 5000); return () => clearInterval(t); }, []);
  const [greet, setGreet] = useState("Welcome");
  useEffect(() => { const h = new Date().getHours(); setGreet(h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"); }, []);

  return (
    <>
      <header className="home-head">
        <div>
          <p className="muted">{greet}</p>
          <div className="brand gold-text">KAMHAD</div>
        </div>
        <Link href="/profile" className="icon-btn" aria-label="Notifications"><Icon name="bell" size={20} /></Link>
      </header>

      <form className="search" onSubmit={(e) => { e.preventDefault(); r.push(`/shop?q=${encodeURIComponent(q)}`); }}>
        <Icon name="search" size={20} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search luxury mirrors…" aria-label="Search" />
        <button type="submit" className="icon-btn" aria-label="Search"><Icon name="arrow" size={18} /></button>
      </form>

      <section className="hero" aria-roledescription="carousel">
        {slides.map((s, k) => (
          <div key={k} className={`hero-slide ${k === i ? "on" : ""}`} aria-hidden={k !== i}>
            <Image src={s.img} alt="" fill priority={k === 0} sizes="100vw" quality={85} style={{ objectPosition: s.pos }} />
          </div>
        ))}
        <div className="hero-copy">
          <span className="eyebrow">{slides[i].eyebrow}</span>
          <h2 className="h1" style={{ whiteSpace: "pre-line" }}>{slides[i].title}</h2>
          <Link href={`/shop?cat=${slides[i].cat}`} className="btn btn-gold">Explore Now <Icon name="arrow" size={18} /></Link>
          <div className="dots">{slides.map((_, k) => <button key={k} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="perks">
          <div className="perk"><Icon name="truck" />Free White-Glove Delivery</div>
          <div className="perk"><Icon name="shield" />10-Year Warranty</div>
          <div className="perk"><Icon name="gem" />Handcrafted Artisanry</div>
        </div>
      </section>

      <section className="section">
        <div className="sec-head"><h2 className="h2">Collections</h2><Link href="/shop" className="link-gold">View all <Icon name="arrow" size={14} /></Link></div>
        <div className="cats">
          {[["Standing", "m8"], ["Wall", "m1"]].map(([c, im]) => (
            <Link key={c} href={`/shop?cat=${c}`} className="cat">
              <div className="cat-img"><Image src={`/mirrors/${im}.jpg`} alt={`${c} mirrors`} fill sizes="240px" /></div>
              <span><b>{c} Mirrors</b><small>{products.filter((p) => p.category === c).length} pieces</small></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sec-head"><div><span className="eyebrow">Curated</span><h2 className="h2">Best Sellers</h2></div><Link href="/shop?sort=rating" className="link-gold">See all</Link></div>
        <div className="hscroll">{[...products].sort((a, b) => b.rating - a.rating).slice(0, 6).map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      <section className="section">
        <div className="promo">
          <div>
            <span className="eyebrow">Members Only</span>
            <h3 className="h2">Enjoy 15% off your first piece</h3>
            <p className="muted" style={{ marginBottom: 14 }}>Use code <b className="gold-text">ELITE15</b> at checkout</p>
            <Link href="/shop" className="btn btn-dark" style={{ height: 44 }}>Shop Now</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="sec-head"><div><span className="eyebrow">Just Arrived</span><h2 className="h2">New Arrivals</h2></div></div>
      </section>
      <div className="grid">{products.slice(10, 16).map((p) => <ProductCard key={p.id} p={p} />)}</div>
    </>
  );
}
