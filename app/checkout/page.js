"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import TopBar from "@/components/TopBar";
import { pkr } from "@/lib/data";
import { useStore, lineItems, totals, SHIPPING } from "@/lib/store";

const CITIES = ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Quetta", "Hyderabad", "Sialkot", "Other"];
const PAY = {
  cod: { label: "Cash on Delivery", note: "Pay in cash when your mirror arrives.", icon: "truck" },
  bank: { label: "Bank Transfer", note: "Bank details are shared on the confirmation call.", icon: "shield" },
  wallet: { label: "JazzCash / EasyPaisa", note: "Payment request is sent to your mobile number.", icon: "gem" },
};
const STEPS = ["Delivery", "Payment", "Review"];
const empty = { name: "", phone: "", email: "", address: "", city: "", area: "", notes: "", shipping: "standard", payment: "cod" };

export default function Checkout() {
  const { ready, cart, promo, placeOrder } = useStore();
  const r = useRouter();
  const [step, setStep] = useState(0);
  const [f, setF] = useState(empty);
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);

  useEffect(() => { try { const s = JSON.parse(localStorage.getItem("km_addr")); if (s) setF((x) => ({ ...x, ...s })); } catch {} }, []);
  useEffect(() => { if (ready && !cart.length && !busy) r.replace("/cart"); }, [ready, cart.length, busy, r]);

  const items = lineItems(cart);
  const t = totals(cart, promo, f.shipping);
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr({ ...err, [k]: null }); };

  const validate = () => {
    const e = {};
    if (f.name.trim().length < 3) e.name = "Please enter your full name";
    if (!/^(\+92|0)3\d{9}$/.test(f.phone.replace(/[\s-]/g, ""))) e.phone = "Enter a valid mobile number, e.g. 0300 1234567";
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email";
    if (f.address.trim().length < 8) e.address = "Please enter your complete address";
    if (!f.city) e.city = "Select your city";
    setErr(e);
    return !Object.keys(e).length;
  };
  const next = () => {
    if (step === 0 && !validate()) return;
    if (step === 0) { const { notes, ...keep } = f; localStorage.setItem("km_addr", JSON.stringify(keep)); }
    setStep((s) => s + 1); window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const submit = () => {
    setBusy(true);
    setTimeout(() => { const id = placeOrder(f); r.replace(`/order/${id}?new=1`); }, 900);
  };

  if (!ready || !items.length) return <TopBar title="Checkout" />;

  const Field = ({ k, label, type = "text", ...rest }) => (
    <div className={`field ${err[k] ? "bad" : ""}`}>
      <label htmlFor={k}>{label}</label>
      <input id={k} type={type} value={f[k]} onChange={set(k)} {...rest} />
      {err[k] && <small>{err[k]}</small>}
    </div>
  );

  return (
    <>
      <TopBar title="Checkout" />
      <ol className="steps" aria-label="Checkout progress">
        {STEPS.map((s, i) => (
          <li key={s} className={i < step ? "done" : i === step ? "on" : ""}>
            <button disabled={i > step} onClick={() => setStep(i)}><span>{i < step ? <Icon name="check" size={14} sw={2.4} /> : i + 1}</span>{s}</button>
          </li>
        ))}
      </ol>

      <div className="cart-wrap co">
        <div className="co-main">
          {step === 0 && (
            <section className="panel">
              <h2 className="h2">Delivery details</h2>
              <div className="field-row">
                {Field({ k: "name", label: "Full name *", autoComplete: "name" })}
                {Field({ k: "phone", label: "Mobile number *", type: "tel", autoComplete: "tel", placeholder: "0300 1234567" })}
              </div>
              {Field({ k: "email", label: "Email (for receipt)", type: "email", autoComplete: "email" })}
              {Field({ k: "address", label: "Complete address *", autoComplete: "street-address", placeholder: "House, street, block" })}
              <div className="field-row">
                <div className={`field ${err.city ? "bad" : ""}`}>
                  <label htmlFor="city">City *</label>
                  <select id="city" value={f.city} onChange={set("city")}><option value="">Select city</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select>
                  {err.city && <small>{err.city}</small>}
                </div>
                {Field({ k: "area", label: "Area / landmark", placeholder: "Near…" })}
              </div>
              <div className="field"><label htmlFor="notes">Delivery notes</label><textarea id="notes" rows={3} value={f.notes} onChange={set("notes")} placeholder="Preferred time, floor, etc." /></div>

              <h3 className="opt-label">DELIVERY METHOD</h3>
              <div className="radios">
                {Object.entries(SHIPPING).map(([k, s]) => (
                  <label key={k} className={`radio ${f.shipping === k ? "on" : ""}`}>
                    <input type="radio" name="ship" checked={f.shipping === k} onChange={() => setF({ ...f, shipping: k })} />
                    <Icon name="truck" size={20} /><span className="grow"><b>{s.label}</b><small>{s.eta}</small></span><strong>{s.fee ? pkr(s.fee) : "Free"}</strong>
                  </label>
                ))}
              </div>
            </section>
          )}

          {step === 1 && (
            <section className="panel">
              <h2 className="h2">Payment method</h2>
              <div className="radios">
                {Object.entries(PAY).map(([k, p]) => (
                  <label key={k} className={`radio ${f.payment === k ? "on" : ""}`}>
                    <input type="radio" name="pay" checked={f.payment === k} onChange={() => setF({ ...f, payment: k })} />
                    <Icon name={p.icon} size={20} /><span className="grow"><b>{p.label}</b><small>{p.note}</small></span>
                  </label>
                ))}
              </div>
              <p className="secure"><Icon name="shield" size={14} /> No payment is taken online. Our concierge confirms every order by phone.</p>
            </section>
          )}

          {step === 2 && (
            <section className="panel">
              <h2 className="h2">Review your order</h2>
              <div className="review-block">
                <div><span className="eyebrow">Deliver to</span><p><b>{f.name}</b><br />{f.address}{f.area && `, ${f.area}`}, {f.city}<br />{f.phone}{f.email && ` · ${f.email}`}</p></div>
                <button className="link-gold" onClick={() => setStep(0)}>Edit</button>
              </div>
              <div className="review-block">
                <div><span className="eyebrow">Delivery & payment</span><p>{SHIPPING[f.shipping].label} ({SHIPPING[f.shipping].eta})<br />{PAY[f.payment].label}</p></div>
                <button className="link-gold" onClick={() => setStep(1)}>Edit</button>
              </div>
              {items.map((x) => (
                <div key={x.key} className="mini-line">
                  <div className="mini-thumb"><Image src={x.p.img} alt="" fill sizes="56px" /></div>
                  <span className="grow"><b>{x.p.name}</b><small>{x.finish} · {x.size} · ×{x.qty}</small></span>
                  <strong>{pkr(x.unit * x.qty)}</strong>
                </div>
              ))}
            </section>
          )}
        </div>

        <aside className="summary">
          <h3 className="opt-label" style={{ marginTop: 0 }}>ORDER SUMMARY <em>{items.reduce((s, x) => s + x.qty, 0)} items</em></h3>
          <div className="sum-row"><span>Subtotal</span><span>{pkr(t.sub)}</span></div>
          {t.disc > 0 && <div className="sum-row" style={{ color: "var(--success)" }}><span>Discount ({promo})</span><span>− {pkr(t.disc)}</span></div>}
          <div className="sum-row"><span>Delivery</span><span>{t.fee ? pkr(t.fee) : "Free"}</span></div>
          <div className="sum-row total"><span>Total</span><span className="gold-text">{pkr(t.total)}</span></div>
          {step < 2 ? (
            <button className="btn btn-gold btn-block" style={{ marginTop: 16 }} onClick={next}>Continue to {STEPS[step + 1]} <Icon name="arrow" size={18} /></button>
          ) : (
            <button className="btn btn-gold btn-block" style={{ marginTop: 16 }} onClick={submit} disabled={busy}>{busy ? <span className="spinner" /> : <>Place Order · {pkr(t.total)}</>}</button>
          )}
          {step > 0 && <button className="btn btn-ghost btn-block" style={{ marginTop: 10 }} onClick={() => setStep(step - 1)}>Back</button>}
        </aside>
      </div>
    </>
  );
}
