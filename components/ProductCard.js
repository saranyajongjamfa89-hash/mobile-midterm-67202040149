import { qtyError } from "@/lib/pricing";
export default function ProductCard({ product, value, onChange }) {
  const error = qtyError(value);
  const step = (d) => onChange(String(Math.min(99, Math.max(0, (Number(value) || 0) + d)) || ""));
  const btn = "size-11 shrink-0 rounded-full bg-rose-100 transition active:scale-90 text-2xl text-rose-900 active:bg-rose-200";
  return (
    <div className="py-3">
      <div className="flex items-center gap-2">
        <span key={value} className="pop text-3xl" aria-hidden>{product.icon}</span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{product.label || product.name}</p>
          <p className="text-sm text-stone-600">{product.price} บาท</p>
        </div>
        <button type="button" className={btn} onClick={() => step(-1)} aria-label={`ลด ${product.name}`}>−</button>
        <input type="number" inputMode="numeric" value={value} placeholder="0"
          onChange={(e) => onChange(e.target.value)} aria-label={`จำนวน ${product.name}`}
          className={`h-11 w-12 shrink-0 rounded-xl border bg-white text-center text-base ${error ? "border-red-600" : "border-stone-300"}`} />
        <button type="button" className={btn} onClick={() => step(1)} aria-label={`เพิ่ม ${product.name}`}>+</button>
      </div>
      {error && <p role="alert" className="mt-2 text-right text-sm text-red-700">{error}</p>}
    </div>
  );
}
