const express = require("express");
const Expense = require("../models/Expense");
const router = express.Router();

// Add new expense
router.post("/", async (req, res) => {
  try {
    const expense = new Expense(req.body);
    await expense.save();
    res.json(expense);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all expenses of a group
router.get("/:group", async (req, res) => {
  const expenses = await Expense.find({ group: req.params.group });
  res.json(expenses);
});

module.exports = router;
