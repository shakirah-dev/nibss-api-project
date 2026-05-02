const express = require("express");
const router = express.Router();

const {
  createAccount,
  checkBalance,
  transferMoney
} = require("../controllers/accountController");

router.post("/create", createAccount);
router.get("/balance/:customerId", checkBalance);
router.post("/transfer", transferMoney);

module.exports = router;