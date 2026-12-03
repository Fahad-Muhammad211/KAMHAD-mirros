"use client";
import { useStore } from "@/lib/store";
import Icon from "./Icon";
export default function Toast() {
  const { toast } = useStore();
  return (
    <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
      <Icon name="check" size={16} /> {toast}
    </div>
  );
}
