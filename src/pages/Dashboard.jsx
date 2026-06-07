import { useMemo, useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import SummaryCard from "../components/SummaryCard";
import { addExpense, deleteExpense, getExpenses } from "../services/expenseService";
import { formatCurrency, getExpenseSummary, sortExpensesByLatest } from "../utils/expenseSummary";

function Dashboard() {
  const [expenses, setExpenses] = useState(() => getExpenses());

  const sortedExpenses = useMemo(() => sortExpensesByLatest(expenses), [expenses]);
  const summary = useMemo(() => getExpenseSummary(expenses), [expenses]);
  const topCategories = Object.entries(summary.byCategory).sort((a, b) => b[1] - a[1]);

  const handleAddExpense = (expense) => {
    const newExpense = addExpense(expense);
    setExpenses((currentExpenses) => [newExpense, ...currentExpenses]);
  };

  const handleDeleteExpense = (expenseId) => {
    const updatedExpenses = deleteExpense(expenseId);
    setExpenses(updatedExpenses);
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
              Personal finance
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Expense Tracker
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              A clean local-first dashboard for daily spending, ready to grow into charts,
              sync, dark mode, and income tracking.
            </p>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <SummaryCard title="Total expenses" value={summary.total} subtitle={`${expenses.length} records saved`} />
          <SummaryCard
            title="This month"
            value={summary.currentMonth}
            subtitle="Based on expense date"
            accent="bg-sky-500"
          />
          <SummaryCard
            title="Categories"
            value={topCategories.length}
            subtitle="Active spending groups"
            accent="bg-amber-400"
          />
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[minmax(320px,420px)_1fr] lg:items-start">
          <div className="space-y-6">
            <ExpenseForm onAddExpense={handleAddExpense} />

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-950">By Category</h2>
              <div className="mt-4 space-y-3">
                {topCategories.length === 0 ? (
                  <p className="text-sm text-slate-500">Category totals will appear after you add expenses.</p>
                ) : (
                  topCategories.map(([category, total]) => (
                    <div key={category} className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 px-4 py-3">
                      <span className="text-sm font-semibold text-slate-700">{category}</span>
                      <span className="text-sm font-bold text-slate-950">{formatCurrency(total)}</span>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-950">Recent Expenses</h2>
                <p className="mt-1 text-sm text-slate-500">Latest items are shown first.</p>
              </div>
            </div>
            <ExpenseList expenses={sortedExpenses} onDelete={handleDeleteExpense} />
          </div>
        </section>
      </div>
    </main>
  );
}

export default Dashboard;
