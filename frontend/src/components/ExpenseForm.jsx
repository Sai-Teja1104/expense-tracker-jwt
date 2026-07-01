import { useState, useEffect } from "react";
import "./ExpenseForm.css";

const CATEGORIES = ["Food", "Transport", "Shopping", "Entertainment", "Health", "Bills", "Other"];

const EMPTY = { title: "", amount: "", category: "Food", date: "", note: "" };

export default function ExpenseForm({ onSubmit, initialData, onCancel }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        amount: initialData.amount || "",
        category: initialData.category || "Food",
        date: initialData.date || "",
        note: initialData.note || "",
      });
    } else {
      setForm(EMPTY);
    }
  }, [initialData]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.amount || !form.date) return;
    onSubmit({ ...form, amount: parseFloat(form.amount) });
    if (!initialData) setForm(EMPTY);
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="e.g. Grocery run"
          value={form.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="amount">Amount (₹)</label>
          <input
            id="amount"
            name="amount"
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="note">Note <span className="optional">(optional)</span></label>
        <textarea
          id="note"
          name="note"
          rows={3}
          placeholder="Any extra details..."
          value={form.note}
          onChange={handleChange}
        />
      </div>

      <div className="form-actions">
        {initialData && (
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn-submit">
          {initialData ? "Save Changes" : "Add Expense"}
        </button>
      </div>
    </form>
  );
}