import "./Summary.css";

const CATEGORY_ICONS = {
  Food: "🍔",
  Transport: "🚗",
  Shopping: "🛍️",
  Entertainment: "🎬",
  Health: "💊",
  Bills: "🧾",
  Other: "📦",
};

export default function Summary({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];
  const thisMonth = new Date().toISOString().slice(0, 7);
  const monthlyTotal = expenses
    .filter((e) => e.date.startsWith(thisMonth))
    .reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="summary">
      <div className="summary-card summary-card--accent">
        <p className="summary-label">Total Spent</p>
        <p className="summary-amount">₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
        <p className="summary-sub">{expenses.length} transactions</p>
      </div>

      <div className="summary-card">
        <p className="summary-label">This Month</p>
        <p className="summary-amount summary-amount--green">
          ₹{monthlyTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
        </p>
        <p className="summary-sub">{new Date().toLocaleString("default", { month: "long", year: "numeric" })}</p>
      </div>

      <div className="summary-card">
        <p className="summary-label">Top Category</p>
        {topCategory ? (
          <>
            <p className="summary-amount summary-amount--warning">
              {CATEGORY_ICONS[topCategory[0]]} {topCategory[0]}
            </p>
            <p className="summary-sub">₹{topCategory[1].toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
          </>
        ) : (
          <p className="summary-amount">—</p>
        )}
      </div>

      <div className="summary-card">
        <p className="summary-label">Categories Used</p>
        <p className="summary-amount">{Object.keys(byCategory).length}</p>
        <p className="summary-sub">out of 7 total</p>
      </div>
    </div>
  );
}