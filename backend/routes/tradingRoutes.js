const express = require("express");
const {
  getRoot,
  getAllHoldings,
  getAllPositions,
  createOrder,
} = require("../controllers/TradingController");

const router = express.Router();

router.get("/", getRoot);
router.get("/allHoldings", getAllHoldings);
router.get("/allPositions", getAllPositions);
router.post("/newOrder", createOrder);

module.exports = router;
