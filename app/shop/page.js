"use client";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Icon from "@/components/Icon";
import ProductCard from "@/components/ProductCard";
import TopBar from "@/components/TopBar";
import { products, categories } from "@/lib/data";

function Shop() {
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") || "");
  const [cat, setCat] = useState(sp.get("cat") || "All");
  const [sort, setSort] = useState(sp.get("sort") || "featured");
  const [view, setView] = useState("grid");

  const list = useMemo(() => {
    let l = products.filter((p) => (cat === "All" || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase()));
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "rating") l = [...l].sort((a, b) => b.rating - a.rating);
    return l;
  }, [q, cat, sort]);

  return (
    <>
      <TopBar title="Shop" />
      <div className="search">
        <Icon name="search" size={20} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name…" aria-label="Search" />
        {q && <button className="icon-btn" style={{ background: "var(--surface-3)", color: "var(--ivory)" }} onClick={() => setQ("")} aria-label="Clear"><Icon name="close" size={16} /></button>}
      </div>
      <div className="chips" role="tablist">
        {categories.map((c) => <button key={c.key} role="tab" aria-selected={cat === c.key} className={`chip ${cat === c.key ? "on" : ""}`} onClick={() => setCat(c.key)}>{c.label}</button>)}
      </div>
      <div className="toolbar">
        <select className="select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
          <option value="featured">Featured</option>
          <option value="rating">Top Rated</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
        </select>
        <div className="view-toggle">
          <button className={view === "grid" ? "on" : ""} onClick={() => setView("grid")}>Grid</button>
          <button className={view === "list" ? "on" : ""} onClick={() => setView("list")}>List</button>
        </div>
      </div>
      <p className="muted" style={{ padding: "0 20px 12px" }}>{list.length} pieces</p>
      {list.length === 0 ? (
        <div className="empty"><div className="empty-ic"><Icon name="search" size={36} /></div><h2 className="h2">No mirrors found</h2><p>Try a different search or category.</p></div>
      ) : (
        <div className={view === "grid" ? "grid" : "list"}>{list.map((p) => <ProductCard key={p.id} p={p} wide={view === "list"} />)}</div>
      )}
    </>
  );
}
export default function Page() { return <Suspense><Shop /></Suspense>; }
