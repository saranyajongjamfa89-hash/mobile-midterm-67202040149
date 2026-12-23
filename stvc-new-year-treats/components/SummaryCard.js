const Row = ({ label, value, strong }) => (
  <div className={`flex justify-between gap-3 py-1 ${strong ? "text-lg font-bold" : ""}`}>
    <span>{label}</span><span className="tabular-nums">{value.toLocaleString("th-TH")} บาท</span>
  </div>
);
export default function SummaryCard({ summary: s }) {
  return (
    <div className="rounded-2xl bg-white p-4">
      {s.items.map((i) => <Row key={i.id} label={`${i.name} × ${i.qty}`} value={i.total} />)}
      <hr className="my-2 border-rose-200" />
      <Row label="ยอดรวม" value={s.subtotal} />
      <Row label={s.discount ? "ส่วนลด 10%" : "ส่วนลด"} value={-s.discount} />
      {s.delivery > 0 && <Row label="ค่าจัดส่ง" value={s.delivery} />}
      <Row label="ยอดสุทธิ" value={s.net} strong />
      <Row label="มัดจำ 50%" value={s.deposit} />
      <Row label="คงเหลือชำระตอนรับ" value={s.balance} />
    </div>
  );
}
