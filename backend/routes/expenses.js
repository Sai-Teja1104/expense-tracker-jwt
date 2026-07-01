import express from "express";
import Expense from "../models/Expense.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// All expense routes are protected
router.use(authMiddleware);

// GET all expenses for logged-in user
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.userId }).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new expense
router.post("/", async (req, res) => {
  const { title, amount, category, date, note } = req.body;
  try {
    const newExpense = new Expense({
      user: req.userId,
      title,
      amount,
      category,
      date,
      note,
    });
    const saved = await newExpense.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update an expense (only if it belongs to user)
router.put("/:id", async (req, res) => {
  try {
    const expense = await Expense.findOne({ _id: req.params.id, user: req.userId });
    if (!expense)
      return res.status(404).json({ message: "Expense not found" });

    const updated = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE an expense (only if it belongs to user)
router.delete("/:id", async (req, res) => {
  try {
    const expense = await Expense.findOne({ _id: req.params.id, user: req.userId });
    if (!expense)
      return res.status(404).json({ message: "Expense not found" });

    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Expense deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;