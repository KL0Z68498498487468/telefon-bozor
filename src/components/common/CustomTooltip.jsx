export default function CustomTooltip({ active, payload, label, dark }) {
  if (!active || !payload?.length) return null;
  return (
    <div className={`px-3 py-2 rounded-xl shadow-xl border text-xs ${dark ? "bg-[#161b27] border-white/10 text-white" : "bg-white border-gray-100 text-gray-800"}`}>
      <div className="font-bold mb-1">{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color }}>{p.name}: {typeof p.value === "number" && p.value > 1000 ? new Intl.NumberFormat("uz-UZ").format(p.value) + " so'm" : p.value}</div>
      ))}
    </div>
  );
}