require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");

const HoldingsModel = require("./model/HoldingsModel");
const PositionsModel = require("./model/PositionsModel");
const OrdersModel = require("./model/OrdersModel");
const { Signup, Login } = require("./controllers/AuthController");

app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true, // allow cookies
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Body parsers
app.use(bodyParser.json());
app.use(cookieParser());

// Connect to MongoDB
const uri = process.env.MONGO_URL;

main()
  .then((res) => console.log("connected to DB"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(uri);
}

//Routers
app.get("/", (req, res) => {
  res.send("HEY");
});

app.get("/allHoldings", async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.post("/newOrder", async (req, res) => {
  let newOrder = new OrdersModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });

  newOrder.save();

  res.send("Order Saved");
});

app.post("/api/auth/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax", // use "none" + secure:true in production
    secure: false,
  });

  return res.json({ success: true });
});

//AuthRoute
app.post("/signup", Signup);

app.post("/login", Login);

const jwt = require("jsonwebtoken");

app.post("/verify", (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.json({ status: false });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return res.json({
      status: true,
      user: decoded.username,
    });
  } catch (err) {
    return res.json({ status: false });
  }
});

//Start the server
const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`app is running at port http://localhost:${PORT}`);
});
