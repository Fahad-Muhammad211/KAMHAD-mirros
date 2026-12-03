"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { pkr } from "@/lib/data";
import Icon from "@/components/Icon";
import TopBar from "@/components/TopBar";
import { useStore } from "@/lib/store";

export default function Profile() {
  const { cartCount, wish, orders, notify } = useStore();
  const [push, setPush] = useState(true);
  const menu = [["heart", "Saved Mirrors"], ["gem", "Elite Rewards"], ["shield", "Privacy & Security"], ["user", "Contact Concierge"]];
  return (
    <>
      <TopBar title="Profile" />
      <div className="profile-wrap">
      <div className="profile-card">
        <div className="avatar">K</div>
        <div><h2 className="h2">Welcome, Guest</h2><span className="tier">GOLD MEMBER</span></div>
      </div>
      <div className="stats">
        <div className="stat"><b>{cartCount}</b><span>In Bag</span></div>
        <div className="stat"><b>{wish.length}</b><span>Saved</span></div>
        <div className="stat"><b>{orders.length}</b><span>Orders</span></div>
      </div>
      <div className="section" id="orders"><div className="sec-head" style={{ marginBottom: 12 }}><h2 className="h2">My Orders</h2></div></div>
      {orders.length === 0 ? <p className="muted" style={{ padding: "0 20px" }}>No orders yet. <Link href="/shop" className="link-gold">Start shopping</Link></p> : (
        <div className="orders">{orders.map((o) => (
          <Link key={o.id} href={`/order/${o.id}`} className="order-row">
            <div className="mini-thumb"><Image src={o.items[0].img} alt="" fill sizes="56px" /></div>
            <span className="grow"><b>#{o.id}</b><br /><small className="muted">{new Date(o.date).toLocaleDateString("en-PK", { dateStyle: "medium" })} · {o.items.reduce((s, x) => s + x.qty, 0)} items</small></span>
            <span style={{ textAlign: "right" }}><b className="price">{pkr(o.total)}</b><span className="pill">{o.status}</span></span>
          </Link>))}
        </div>)}
      <div className="menu">
        {menu.map(([ic, t]) => (
          <button key={t} className="menu-item" onClick={() => notify(`${t} — coming soon`)}><Icon name={ic} size={20} /><span className="grow">{t}</span><Icon name="arrow" size={16} /></button>
        ))}
        <div className="menu-item"><Icon name="bell" size={20} /><span className="grow">Notifications</span><button role="switch" aria-checked={push} aria-label="Notifications" className={`switch ${push ? "on" : ""}`} onClick={() => setPush(!push)} /></div>
      </div>
      <p className="muted" style={{ textAlign: "center" }}>KAMHAD Luxury Mirrors · v1.0</p>
      </div>
    </>
  );
}
