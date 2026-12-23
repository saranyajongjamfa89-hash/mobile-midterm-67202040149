"use client";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import SummaryCard from "@/components/SummaryCard";
import { PRODUCTS, DISCOUNT_MIN, DELIVERY_FEE, qtyError, calculate } from "@/lib/pricing";

const main = "min-h-14 w-full rounded-2xl bg-red-800 px-4 text-lg font-semibold text-white active:bg-red-900";
const field = "w-full rounded-xl border border-stone-300 bg-white p-3 text-base";
const emptyForm = { name: "", phone: "", address: "" };

export default function Home() {
  const [step, setStep] = useState(1);
  const [qty, setQty] = useState({});
  const [method, setMethod] = useState("pickup");
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [code, setCode] = useState("");
  const s = calculate(qty, method);
  const go = (n) => { setMessage(""); setStep(n); window.scrollTo(0, 0); };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  function next() {
    if (PRODUCTS.some((p) => qtyError(qty[p.id]))) return setMessage("กรุณาแก้ไขจำนวนที่ไม่ถูกต้อง");
    if (!s.items.length) return setMessage("กรุณาเลือกสินค้าอย่างน้อย 1 ชิ้น");
    go(2);
  }
  function confirm() {
    if (!form.name.trim() || !/^0\d{8,9}$/.test(form.phone)) return setMessage("กรอกชื่อ และเบอร์โทร 9–10 หลักที่ขึ้นต้นด้วย 0");
    if (method === "delivery" && !form.address.trim()) return setMessage("กรอกที่อยู่จัดส่ง");
    setCode("STVC-" + Date.now().toString(36).toUpperCase().slice(-6));
    go(3);
  }
  function reset() { setQty({}); setMethod("pickup"); setForm(emptyForm); go(1); }

  return (
    <div className="mx-auto min-h-dvh max-w-md px-4 pb-8">
      <div aria-hidden className="pointer-events-none fixed inset-0 z-20 overflow-hidden text-white motion-reduce:hidden">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={`${step}-${i}`} className="fall absolute top-0 opacity-70" style={{ left: `${(i * 37) % 95}%`, animationDelay: `${(i % 7) * (step === 3 ? 0.15 : 1.3)}s`, animationDuration: `${step === 3 ? 3 : 9 + (i % 4)}s` }}>
            {step === 3 ? ["🎉", "✨", "🎊"][i % 3] : ["❄️", "❅"][i % 2]}
          </span>))}
      </div>
      <header className="relative -mx-4 mb-4 overflow-hidden rounded-b-[2.5rem] border-b-4 border-amber-300 bg-gradient-to-b from-red-800 to-red-600 px-4 pb-6 text-center text-white shadow-xl">
        <div className="candy -mx-4 h-3" />
        <div aria-hidden className="flex justify-between py-2">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="light size-3 rounded-full" style={{ color: ["#fde047", "#4ade80", "#60a5fa", "#fff"][i % 4], animationDelay: `${(i % 4) * 0.3}s` }} />))}
        </div>
        <p className="text-5xl" aria-hidden><span className="sway">🎄</span><span className="sway">🎅</span><span className="sway">🎁</span></p>
        <p className="mt-2 font-semibold text-amber-200">Merry Christmas &amp; Happy New Year</p>
        <h1 className="text-2xl font-bold">STVC New Year Treats</h1>
        <p className="text-sm">{["เลือกขนมและวิธีรับสินค้า", "ตรวจสอบยอดชำระ", "รับคำสั่งจองแล้ว"][step - 1]}</p>
      </header>

      {step === 1 && (<main className="space-y-4">
        {[...new Set(PRODUCTS.map((p) => p.group))].map((group) => (
          <section key={group} className="rounded-3xl border-4 border-amber-300 bg-white px-3 pt-3 shadow-xl">
            <h2 className="rounded-full bg-green-800 py-1 text-center text-lg font-bold text-white">🎀 {group} 🎀</h2>
            {PRODUCTS.filter((p) => p.group === group).map((p) => (
              <ProductCard key={p.id} product={p} value={qty[p.id] ?? ""}
                onChange={(v) => { setQty({ ...qty, [p.id]: v }); setMessage(""); }} />))}
          </section>))}
        <fieldset className="grid grid-cols-2 gap-3">
          <legend className="mb-2 font-semibold text-white">วิธีรับสินค้า</legend>
          {[["pickup", "รับที่จุดจำหน่าย"], ["delivery", `จัดส่ง +${DELIVERY_FEE} บาท`]].map(([v, label]) => (
            <label key={v} className={`flex min-h-14 items-center justify-center rounded-xl border-2 px-2 text-center ${method === v ? "border-red-800 bg-red-100 font-semibold" : "border-stone-300 bg-white"}`}>
              <input type="radio" name="method" className="sr-only" checked={method === v} onChange={() => setMethod(v)} />{label}
            </label>))}
        </fieldset>
        <div className="rounded-2xl bg-amber-100 p-3 text-sm">
          <div className="mb-2 h-3 overflow-hidden rounded-full bg-white">
            <div className="h-full rounded-full bg-gradient-to-r from-green-600 to-red-600 transition-all duration-500" style={{ width: `${Math.min(100, (s.subtotal / DISCOUNT_MIN) * 100)}%` }} />
          </div>
          {s.subtotal >= DISCOUNT_MIN ? "🎉 คุณได้รับส่วนลด 10% แล้ว" : `ซื้อเพิ่มอีก ${DISCOUNT_MIN - s.subtotal} บาท รับส่วนลด 10%`}
        </div>
      </main>)}

      {step === 2 && (<main className="space-y-3">
        <SummaryCard summary={s} />
        <input className={field} placeholder="ชื่อ-สกุลผู้สั่ง" aria-label="ชื่อ-สกุล" value={form.name} onChange={set("name")} />
        <input className={field} placeholder="เบอร์โทร" aria-label="เบอร์โทร" type="tel" value={form.phone} onChange={set("phone")} />
        {method === "delivery" && <textarea className={field} placeholder="ที่อยู่จัดส่ง" aria-label="ที่อยู่จัดส่ง" value={form.address} onChange={set("address")} />}
      </main>)}

      {step === 3 && (<main className="space-y-4">
        <div className="rounded-2xl border-2 border-dashed border-red-800 bg-white p-5 text-center">
          <p>รหัสคำสั่งซื้อ</p><p className="text-3xl font-bold text-red-900">{code}</p>
          <p className="mt-3 inline-block rounded-full bg-amber-100 px-4 py-1">สถานะ: รอชำระมัดจำ</p>
          <p className="mt-3 text-sm">{form.name}, {method === "delivery" ? "จัดส่งตามที่อยู่" : "รับที่จุดจำหน่าย"}</p>
        </div>
        <SummaryCard summary={s} />
      </main>)}

      <div className={`mt-4 space-y-3 ${step === 1 ? "sticky bottom-0 z-10 -mx-4 rounded-t-3xl bg-white/95 p-4 shadow-[0_-4px_16px_rgba(159,18,57,0.15)]" : ""}`}>
        {step === 1 && <p className="flex justify-between text-lg font-bold"><span>ยอดรวม</span><span key={s.subtotal} className="pop text-red-800">{s.subtotal.toLocaleString("th-TH")} บาท</span></p>}
        {message && <p role="alert" className="rounded-xl bg-red-100 p-3 text-red-800">{message}</p>}
        {step === 1 && <button className={main} onClick={next}>ดูสรุปยอด</button>}
        {step === 2 && (<>
          <button className={main} onClick={confirm}>ยืนยันการจอง</button>
          <button className="min-h-12 w-full text-red-900 underline !text-amber-200" onClick={() => go(1)}>กลับไปแก้ไขรายการ</button>
        </>)}
        {step === 3 && <button className={main} onClick={reset}>สั่งจองรายการใหม่</button>}
      </div>
    </div>
  );
}
