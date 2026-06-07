import { formatCurrency, formatDisplayDate } from "../utils/expenseSummary";

function ExpenseCard({ expense, onDelete }) {
  return (
    <article className="animate-fade-in rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-slate-950">{expense.title}</h3>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <span className="rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-700">
              {expense.category}
            </span>
            <span>{formatDisplayDate(expense.date)}</span>
          </div>
        </div>
        <p className="shrink-0 text-lg font-bold text-slate-950">
          {formatCurrency(expense.amount)}
        </p>
      </div>

      {expense.notes ? <p className="mt-4 text-sm leading-6 text-slate-600">{expense.notes}</p> : null}

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={() => onDelete(expense.id)}
          className="rounded-xl border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-50 active:translate-y-0"
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default ExpenseCard;
