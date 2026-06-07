const STORAGE_KEY = "expenses";

const readExpenses = () => {
  try {
    const expenses = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(expenses) ? expenses : [];
  } catch {
    return [];
  }
};

const writeExpenses = (expenses) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};

export const getExpenses = () => {
  return readExpenses();
};

export const addExpense = (expense) => {
  const expenses = readExpenses();
  const newExpense = {
    ...expense,
    id: crypto.randomUUID(),
    amount: Number(expense.amount),
    createdAt: new Date().toISOString(),
  };

  const updatedExpenses = [newExpense, ...expenses];
  writeExpenses(updatedExpenses);
  return newExpense;
};

export const deleteExpense = (expenseId) => {
  const updatedExpenses = readExpenses().filter((expense) => expense.id !== expenseId);
  writeExpenses(updatedExpenses);
  return updatedExpenses;
};

export const updateExpense = (expenseId, updates) => {
  const updatedExpenses = readExpenses().map((expense) =>
    expense.id === expenseId
      ? {
          ...expense,
          ...updates,
          amount: updates.amount === undefined ? expense.amount : Number(updates.amount),
          updatedAt: new Date().toISOString(),
        }
      : expense,
  );

  writeExpenses(updatedExpenses);
  return updatedExpenses.find((expense) => expense.id === expenseId) ?? null;
};
