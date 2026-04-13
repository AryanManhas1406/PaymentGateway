const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDb = require("./config/db.js"
);
const paymentRoutes = require("./routes/paymentRoutes.js")

const app = express();


app.use(cors());
app.use("/", paymentRoutes);
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("Payment Gateway Server Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDb();
});