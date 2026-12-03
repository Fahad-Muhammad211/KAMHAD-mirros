"use client";
import Link from "next/link";
import Icon from "@/components/Icon";
import ProductCard from "@/components/ProductCard";
import TopBar from "@/components/TopBar";
import { products } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function Wishlist() {
  const { wish } = useStore();
  const list = products.filter((p) => wish.includes(p.id));
  return (
    <>
      <TopBar title="Wishlist" />
      {list.length === 0 ? (
        <div className="empty"><div className="empty-ic"><Icon name="heart" size={36} /></div><h2 className="h2">Nothing saved yet</h2><p>Tap the heart on any mirror to keep it here.</p><Link href="/shop" className="btn btn-gold">Discover Mirrors</Link></div>
      ) : (
        <><p className="muted" style={{ padding: "16px 20px" }}>{list.length} saved pieces</p><div className="grid">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div></>
      )}
    </>
  );
}
