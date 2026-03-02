const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");
const auth = require("../middleware/auth");

// Protect all routes
router.use(auth);

// GET all transactions for logged-in user
router.get("/", async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ADD new transaction
router.post("/", async (req, res) => {
  const { text, amount } = req.body;
  if (!text || amount === undefined) return res.status(400).json({ message: "Invalid input" });

  try {
    const transaction = await Transaction.create({ text, amount, user: req.user.id });
    res.status(201).json(transaction);
  } catch (err) {
    res.status(500).json({ message: "Failed to create transaction" });
  }
});

// UPDATE transaction
router.put("/:id", async (req, res) => {
  const { text, amount } = req.body;
  if (!text || amount === undefined) return res.status(400).json({ message: "Invalid input" });

  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    if (transaction.user.toString() !== req.user.id) return res.status(403).json({ message: "Not allowed" });

    transaction.text = text;
    transaction.amount = amount;
    await transaction.save();
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ message: "Failed to update transaction" });
  }
});

// DELETE transaction
router.delete("/:id", async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    if (transaction.user.toString() !== req.user.id) return res.status(403).json({ message: "Not allowed" });

    await transaction.deleteOne();
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete transaction" });
  }
});

module.exports = router;