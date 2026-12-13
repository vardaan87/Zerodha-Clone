const HoldingsModel = require("../model/HoldingsModel");
const PositionsModel = require("../model/PositionsModel");
const OrdersModel = require("../model/OrdersModel");

module.exports.getRoot = (req, res) => {
  res.send("HEY");
};

module.exports.getAllHoldings = async (req, res) => {
  const allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
};

module.exports.getAllPositions = async (req, res) => {
  const allPositions = await PositionsModel.find({});
  res.json(allPositions);
};

module.exports.createOrder = async (req, res) => {
  const newOrder = new OrdersModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });

  await newOrder.save();
  res.send("Order Saved");
};
