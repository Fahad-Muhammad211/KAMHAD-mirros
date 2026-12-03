"use client";
import Link from "next/link";
import Image from "next/image";
import Icon from "./Icon";
import { useStore } from "@/lib/store";
import { pkr } from "@/lib/data";

export default function ProductCard({ p, wide }) {
  const { wish, toggleWish, addToCart } = useStore();
  const saved = wish.includes(p.id);
  return (
    <article className={`card ${wide ? "card-wide" : ""}`}>
      <Link href={`/product/${p.id}`} className="card-img">
        <Image src={p.img} alt={p.name} fill sizes="(max-width:480px) 50vw, 220px" />
        {p.isNew && <span className="tag">New</span>}
        {p.oldPrice && <span className="tag tag-sale">-20%</span>}
      </Link>
      <button className={`fab-heart ${saved ? "on" : ""}`} onClick={() => toggleWish(p.id)} aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}>
        <Icon name="heart" size={18} fill={saved ? "currentColor" : "none"} />
      </button>
      <div className="card-body">
        <span className="eyebrow">{p.category}</span>
        <Link href={`/product/${p.id}`} className="card-title">{p.name}</Link>
        <div className="card-row">
          <div>
            <strong className="price">{pkr(p.price)}</strong>
            <span className="rating"><Icon name="star" size={12} fill="currentColor" sw={0} /> {p.rating}</span>
          </div>
          <button className="mini-add" onClick={() => addToCart(p.id, p.sizes[1], p.finishes[0].name)} aria-label={`Add ${p.name} to bag`}>
            <Icon name="plus" size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
