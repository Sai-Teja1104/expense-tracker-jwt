import "./ExpenseItem.css";

const CATEGORY_ICONS = {
  Food: "🍔",
  Transport: "🚗",
  Shopping: "🛍️",
  Entertainment: "🎬",
  Health: "💊",
  Bills: "🧾",
  Other: "📦",
};

const CATEGORY_COLORS = {
  Food: "#f9b44a",
  Transport: "#6c63ff",
  Shopping: "#ff5c6c",
  Entertainment: "#3ecf8e",
  Health: "#4ac8f9",
  Bills: "#a78bfa",
  Other: "#8b8fa8",
};

export default function ExpenseItem({ expense, onEdit, onDelete }) {
  const { _id, title, amount, category, date, note } = expense;
  const color = CATEGORY_COLORS[category] || "#8b8fa8";

  function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  return (
    <div className="expense-item">
      <div className="expense-icon" style={{ background: `${color}20`, color }}>
        {CATEGORY_ICONS[category] || "📦"}
      </div>

      <div className="expense-details">
        <p className="expense-title">{title}</p>
        <p className="expense-meta">
          <span className="expense-category" style={{ color }}>{category}</span>
          <span className="expense-dot">·</span>
          <span className="expense-date">{formatDate(date)}</span>
        </p>
        {note && <p className="expense-note">{note}</p>}
      </div>

      <div className="expense-right">
        <p className="expense-amount">
          ₹{parseFloat(amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
        </p>
        <div className="expense-actions">
          <button
            className="action-btn action-btn--edit"
            onClick={() => onEdit(expense)}
            title="Edit"
          >
            ✏️
          </button>
          <button
            className="action-btn action-btn--delete"
            onClick={() => onDelete(_id)}
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}