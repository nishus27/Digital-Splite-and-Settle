const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const expenseRoutes = require("./routes/expenseRoutes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/splitsettle");

app.use("/api/expenses", expenseRoutes);

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
