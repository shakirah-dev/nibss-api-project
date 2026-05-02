const Account = require("../models/Account");

// Create Account
const createAccount = async (req, res) => {
  try {
    const { customerId } = req.body;

    const existingAccount = await Account.findOne({ customerId });

    if (existingAccount) {
      return res.status(400).json({
        message: "Customer already has an account"
      });
    }

    const accountNumber = Math.floor(
      1000000000 + Math.random() * 9000000000
    ).toString();

    const account = await Account.create({
      customerId,
      accountNumber,
      balance: 15000
    });

    res.status(201).json({
      message: "Account created successfully",
      account
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Check Balance
const checkBalance = async (req, res) => {
  try {
    const { customerId } = req.params;

    const account = await Account.findOne({ customerId });

    if (!account) {
      return res.status(404).json({
        message: "Account not found"
      });
    }

    res.json({
      accountNumber: account.accountNumber,
      balance: account.balance
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Transfer Money
const transferMoney = async (req, res) => {
  try {
    const {
      senderCustomerId,
      receiverAccountNumber,
      amount
    } = req.body;

    const sender = await Account.findOne({
      customerId: senderCustomerId
    });

    if (!sender) {
      return res.status(404).json({
        message: "Sender account not found"
      });
    }

    const receiver = await Account.findOne({
      accountNumber: receiverAccountNumber
    });

    if (!receiver) {
      return res.status(404).json({
        message: "Receiver account not found"
      });
    }

    if (sender.balance < amount) {
      return res.status(400).json({
        message: "Insufficient balance"
      });
    }

    sender.balance -= amount;
    receiver.balance += amount;

    await sender.save();
    await receiver.save();

    res.json({
      message: "Transfer successful",
      senderBalance: sender.balance
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createAccount,
  checkBalance,
  transferMoney
};