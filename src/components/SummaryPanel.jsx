function SummaryPanel({ expenses, total }) {
  const categoryTotals = {};

  expenses.forEach((expense) => {
    if (categoryTotals[expense.category]) {
      categoryTotals[expense.category] += Number(expense.amount);
    } else {
      categoryTotals[expense.category] = Number(expense.amount);
    }
  });

  return (
    <div className="summary">
      <h2>Total Expenses: ₹{total.toFixed(2)}</h2>

      <h3>Category Breakdown</h3>

      {Object.keys(categoryTotals).length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        Object.entries(categoryTotals).map(([category, amount]) => (
          <p key={category}>
            {category}: ₹{amount.toFixed(2)}
          </p>
        ))
      )}
    </div>
  );
}

export default SummaryPanel;