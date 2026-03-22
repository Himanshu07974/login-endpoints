const express = require("express");
const app = express();

const dotenv = require("dotenv");
dotenv.config();

const connect = require("./db.js");
const UserModel = require("./User.js");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const authMiddleWare = require("./authMiddleware.js");

app.use(express.json());

app.post("/signup", async (req, res) => {
  const { username, password } = req.body;

  const hash = bcrypt.hashSync(password, 10);
  const user = await UserModel.create({
    username,
    password: hash,
  });

  res.json({
    username: username,
    password: hash,
  });
});

app.post("/signin", async (req, res) => {
  const { username, password } = req.body;
  const user = await UserModel.findOne({ username });
  if (!user) {
    return res.json({
      message: "User Not Found",
    });
  }
  const isPassword = await bcrypt.compare(password, user.password);
  console.log(isPassword);
  if (!isPassword) {
    return res.json({
      message: "Invaild Password",
    });
  }
  const token = jwt.sign({ username: username }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
  res.json({
    username,
    token,
  });
});

app.get("/me", authMiddleWare, (req, res) => {
  res.json({
    username: req.user.username,
  });
});

connect();
app.listen(3000, () => {
  console.log("it is running on 3000");
});
