import { formatCurrency } from "../utils/expenseSummary";

function SummaryCard({ title, value, subtitle, accent = "bg-emerald-500" }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-2xl font-bold text-slate-950">{formatCurrency(value)}</p>
        </div>
        <span className={`h-10 w-10 rounded-xl ${accent}`} aria-hidden="true" />
      </div>
      {subtitle ? <p className="mt-4 text-sm text-slate-500">{subtitle}</p> : null}
    </article>
  );
}

export default SummaryCard;
