import ExpenseItem from "./ExpenseItem";
import "./ExpenseList.css";

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-icon">💸</p>
        <p className="empty-title">No expenses here</p>
        <p className="empty-desc">Add your first expense using the form.</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense._id}
          expense={expense}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}