const expenseSchema = new mongoose.Schema({
  group: String,
  description: String,
  amount: Number,
  paidBy: String,
  upi: String,  // ✅ New field
  splitBetween: [String],
  date: { type: Date, default: Date.now }
});
