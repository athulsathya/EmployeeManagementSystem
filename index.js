const express = require("express");
const app = express();

require("dotenv").config();

const connectDb = require("./config/db");
const employeRoute = require("./routes/employeRoute");

connectDb();

app.use(express.json());

app.use("/api", employeRoute);

app.get("/", (req, res) => {
  res.send("Employee database management is running");
});

app.listen(process.env.PORT, () => {
  console.log(`Server Running on http://localhost:${process.env.PORT}`);
});
