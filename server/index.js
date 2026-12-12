require("dotenv").config();
const dns = require("node:dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);
const cors = require("cors");

const express = require("express");
const connectDB = require("./db/db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

connectDB();

app.get("/", (req, res) => {
  res.json({
    msg: "WELCOME TO THE CRUD API 3.7",
  });
});

app.use("/api/model", require("./routes/userRoute"));

app.listen(PORT, (req, res) => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
