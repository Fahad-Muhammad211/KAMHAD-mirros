"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { useStore } from "@/lib/store";

const items = [
  { href: "/", icon: "home", label: "Home" },
  { href: "/shop", icon: "grid", label: "Shop" },
  { href: "/wishlist", icon: "heart", label: "Saved" },
  { href: "/cart", icon: "bag", label: "Bag" },
  { href: "/profile", icon: "user", label: "Profile" },
];

export default function BottomNav() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const path = mounted ? pathname : "";
  const { cartCount, wish } = useStore();
  return (
    <nav className={`bnav ${path.startsWith("/product") ? "hide-m" : ""}`} aria-label="Main">
      <Link href="/" className="nav-brand gold-text">KAMHAD</Link>
      {items.map((it) => {
        const active = it.href === "/" ? path === "/" : path.startsWith(it.href);
        const badge = !mounted ? 0 : it.icon === "bag" ? cartCount : it.icon === "heart" ? wish.length : 0;
        return (
          <Link key={it.href} href={it.href} className={`bnav-item ${active ? "on" : ""}`} aria-current={active ? "page" : undefined}>
            <span className="bnav-ic">
              <Icon name={it.icon} fill={active && it.icon === "heart" ? "currentColor" : "none"} />
              {badge > 0 && <b className="badge">{badge}</b>}
            </span>
            <span>{it.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
