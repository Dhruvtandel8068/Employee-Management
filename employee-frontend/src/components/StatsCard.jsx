export default function StatsCard({ title, value, subtitle, icon }) {
  return (
    <div className="card">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">{value}</h3>
        </div>
        <div className="rounded-2xl bg-brand-50 p-3 text-brand-600">{icon}</div>
      </div>
      <p className="text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}