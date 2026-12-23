const cookie = (id, name, icon) => [[190, 100], [280, 150]].map(([g, price]) => (
  { id: `${id}${g}`, group: name, label: `${g} กรัม / กระปุก`, name: `${name} ${g} ก.`, price, icon }));
export const PRODUCTS = [
  { id: "milk", group: "เค้ก", name: "เค้กนมสด", price: 220, icon: "🍰" },
  { id: "cream", group: "เค้ก", name: "เค้กครีม", price: 200, icon: "🎂" },
  { id: "jam", group: "เค้ก", name: "เค้กแยม", price: 200, icon: "🍓" },
  ...cookie("corn", "คุกกี้คอร์นเฟลก", "🍪"),
  ...cookie("grain", "คุกกี้ธัญพืช", "🌾"),
];
export const DISCOUNT_MIN = 500, DISCOUNT_RATE = 0.1, DELIVERY_FEE = 50, DEPOSIT_RATE = 0.5;

// ช่องว่าง = ไม่ได้เลือกสินค้านั้น
export function qtyError(v) {
  if (v === "" || v === undefined) return "";
  const n = Number(v);
  if (n < 0) return "จำนวนต้องไม่ติดลบ";
  if (n === 0) return "จำนวนต้องมากกว่า 0 หรือเว้นว่างไว้";
  if (!Number.isInteger(n)) return "กรอกเป็นจำนวนเต็ม";
  if (n > 99) return "สั่งได้ไม่เกิน 99 ชิ้นต่อรายการ";
  return "";
}

export function calculate(qty, method) {
  const items = PRODUCTS.filter((p) => qty[p.id] && !qtyError(qty[p.id]))
    .map((p) => ({ ...p, qty: Number(qty[p.id]), total: p.price * Number(qty[p.id]) }));
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const discount = subtotal >= DISCOUNT_MIN ? Math.round(subtotal * DISCOUNT_RATE) : 0;
  const delivery = method === "delivery" && subtotal > 0 ? DELIVERY_FEE : 0;
  const net = subtotal - discount + delivery;
  const deposit = Math.ceil(net * DEPOSIT_RATE);
  return { items, subtotal, discount, delivery, net, deposit, balance: net - deposit };
}
