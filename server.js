//SERVER.JS                                                 
const express = require("express");
const app = express();
app.use(express.json());
const path = require("path");
const fs = require("fs");
const { userRouter } = require("./routes/user.router");

const connectDB = require("./database/dbconnect");
require("dotenv").config();

app.get("/", (req, res) => {
  res.send("Welcome to chowdeck");
});

app.use("/signup/user", userRouter);

const PORT = 9000;

connectDB();
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});