import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import AuthForm from "./components/AuthForm";
import {
  fetchExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "./api/expenseApi";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);
  const [filterCategory, setFilterCategory] = useState("All");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Restore session on page load
  useEffect(() => {
    const savedUser = sessionStorage.getItem("user");
    const savedToken = sessionStorage.getItem("token");
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Fetch expenses when user logs in
  useEffect(() => {
    if (user) loadExpenses();
  }, [user]);

  async function loadExpenses() {
    try {
      setLoading(true);
      const data = await fetchExpenses();
      setExpenses(data);
    } catch {
      setError("Could not load expenses. Is the server running?");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    setUser(null);
    setExpenses([]);
    setEditingExpense(null);
    setError("");
  }

  async function handleAdd(formData) {
    try {
      const created = await createExpense(formData);
      setExpenses((prev) => [created, ...prev]);
    } catch {
      setError("Failed to add expense.");
    }
  }

  async function handleUpdate(id, formData) {
    try {
      const updated = await updateExpense(id, formData);
      setExpenses((prev) => prev.map((e) => (e._id === id ? updated : e)));
      setEditingExpense(null);
    } catch {
      setError("Failed to update expense.");
    }
  }

  async function handleDelete(id) {
    try {
      await deleteExpense(id);
      setExpenses((prev) => prev.filter((e) => e._id !== id));
    } catch {
      setError("Failed to delete expense.");
    }
  }

  // Show auth screen if not logged in
  if (!user) {
    return <AuthForm onAuth={setUser} />;
  }

  const categories = ["All", "Food", "Transport", "Shopping", "Entertainment", "Health", "Bills", "Other"];
  const filtered = filterCategory === "All"
    ? expenses
    : expenses.filter((e) => e.category === filterCategory);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">₹</span>
            <span className="logo-text">ExpenseTracker</span>
          </div>
          <div className="header-right">
            <span className="header-user">👋 {user.name}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-banner">
            ⚠ {error}
            <button onClick={() => setError("")} className="error-close">✕</button>
          </div>
        )}

        <Summary expenses={expenses} />

        <div className="content-grid">
          <section className="form-section">
            <h2 className="section-title">
              {editingExpense ? "Edit Expense" : "Add Expense"}
            </h2>
            <ExpenseForm
              onSubmit={editingExpense
                ? (data) => handleUpdate(editingExpense._id, data)
                : handleAdd}
              initialData={editingExpense}
              onCancel={() => setEditingExpense(null)}
            />
          </section>

          <section className="list-section">
            <div className="list-header">
              <h2 className="section-title">Transactions</h2>
              <select
                className="category-filter"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="loading-state">Loading expenses…</div>
            ) : (
              <ExpenseList
                expenses={filtered}
                onEdit={setEditingExpense}
                onDelete={handleDelete}
              />
            )}
          </section>
        </div>
      </main>
    </div>
  );
}