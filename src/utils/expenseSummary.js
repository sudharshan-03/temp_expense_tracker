export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDisplayDate = (date) => {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

export const sortExpensesByLatest = (expenses) => {
  return [...expenses].sort((a, b) => {
    const dateDifference = new Date(b.date) - new Date(a.date);
    return dateDifference || new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0);
  });
};

export const getExpenseSummary = (expenses) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  return expenses.reduce(
    (summary, expense) => {
      const amount = Number(expense.amount) || 0;
      const expenseDate = new Date(expense.date);

      summary.total += amount;
      summary.byCategory[expense.category] = (summary.byCategory[expense.category] ?? 0) + amount;

      if (
        expenseDate.getMonth() === currentMonth &&
        expenseDate.getFullYear() === currentYear
      ) {
        summary.currentMonth += amount;
      }

      return summary;
    },
    {
      total: 0,
      currentMonth: 0,
      byCategory: {},
    },
  );
};
