import ExpenseCard from "./ExpenseCard";

function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm">
        <p className="text-lg font-semibold text-slate-900">No expenses yet</p>
        <p className="mt-2 text-sm text-slate-500">
          Add your first expense to start seeing your spending history here.
        </p>
      </section>
    );
  }

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {expenses.map((expense) => (
        <ExpenseCard key={expense.id} expense={expense} onDelete={onDelete} />
      ))}
    </section>
  );
}

export default ExpenseList;
