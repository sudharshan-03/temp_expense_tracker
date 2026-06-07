import { useState } from "react";

const categories = ["Food", "Travel", "Shopping", "Bills", "Health", "Entertainment", "Others"];

const initialFormState = {
  title: "",
  amount: "",
  category: "Food",
  notes: "",
  date: new Date().toISOString().split("T")[0],
};

function ExpenseForm({ onAddExpense }) {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setFormData((currentData) => ({ ...currentData, [field]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [field]: "" }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.title.trim()) {
      nextErrors.title = "Title is required";
    }

    if (!formData.amount) {
      nextErrors.amount = "Amount is required";
    } else if (Number(formData.amount) <= 0) {
      nextErrors.amount = "Amount must be greater than 0";
    }

    if (!formData.category) {
      nextErrors.category = "Category is required";
    }

    if (!formData.date) {
      nextErrors.date = "Date is required";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    onAddExpense({
      title: formData.title.trim(),
      amount: Number(formData.amount),
      category: formData.category,
      notes: formData.notes.trim(),
      date: formData.date,
    });

    setFormData(initialFormState);
    setErrors({});
  };

  const inputClasses =
    "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none transition duration-200 placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100";

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-950">Add Expense</h2>
          <p className="mt-1 text-sm text-slate-500">Track spending while the details are fresh.</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          Title
          <input
            type="text"
            value={formData.title}
            onChange={(event) => updateField("title", event.target.value)}
            placeholder="Lunch, rent, cab..."
            className={inputClasses}
          />
          {errors.title ? <span className="mt-1 block text-xs text-rose-600">{errors.title}</span> : null}
        </label>

        <label className="text-sm font-medium text-slate-700">
          Amount
          <input
            type="number"
            min="0"
            step="0.01"
            value={formData.amount}
            onChange={(event) => updateField("amount", event.target.value)}
            placeholder="0"
            className={inputClasses}
          />
          {errors.amount ? <span className="mt-1 block text-xs text-rose-600">{errors.amount}</span> : null}
        </label>

        <label className="text-sm font-medium text-slate-700">
          Category
          <select
            value={formData.category}
            onChange={(event) => updateField("category", event.target.value)}
            className={inputClasses}
          >
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
          {errors.category ? <span className="mt-1 block text-xs text-rose-600">{errors.category}</span> : null}
        </label>

        <label className="text-sm font-medium text-slate-700">
          Date
          <input
            type="date"
            value={formData.date}
            onChange={(event) => updateField("date", event.target.value)}
            className={inputClasses}
          />
          {errors.date ? <span className="mt-1 block text-xs text-rose-600">{errors.date}</span> : null}
        </label>
      </div>

      <label className="mt-4 block text-sm font-medium text-slate-700">
        Notes
        <textarea
          value={formData.notes}
          onChange={(event) => updateField("notes", event.target.value)}
          placeholder="Optional context"
          rows="3"
          className={`${inputClasses} resize-none`}
        />
      </label>

      <button
        type="submit"
        className="mt-6 w-full rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-md active:translate-y-0 sm:w-auto"
      >
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;
