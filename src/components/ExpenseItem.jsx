function ExpenseItem({ expense, deleteExpense }) {
  return (
    <div className="expense-card">
      <div>
        <h3>{expense.name}</h3>
        <p>{expense.category}</p>
      </div>

      <div>
        <h3>${expense.amount}</h3>
        <button onClick={() => deleteExpense(expense.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ExpenseItem;