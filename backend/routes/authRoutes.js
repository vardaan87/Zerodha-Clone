const express = require("express");
const {
  Signup,
  Login,
  Logout,
  Verify,
} = require("../controllers/AuthController");

const router = express.Router();

router.post("/signup", Signup);
router.post("/login", Login);
router.post("/api/auth/logout", Logout);
router.post("/verify", Verify);

module.exports = router;
