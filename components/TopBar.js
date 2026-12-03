"use client";
import { useRouter } from "next/navigation";
import Icon from "./Icon";
export default function TopBar({ title, right }) {
  const r = useRouter();
  return (
    <header className="topbar">
      <button className="icon-btn" onClick={() => r.back()} aria-label="Go back"><Icon name="back" /></button>
      <h1 className="topbar-title">{title}</h1>
      <div className="topbar-right">{right}</div>
    </header>
  );
}
