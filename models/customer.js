const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  phone: {
    type: String
  },

  bvn: {
    type: String
  },

  nin: {
    type: String
  },

  verified: {
    type: Boolean,
    default: false
  },

  accountCreated: {
    type: Boolean,
    default: false
  }

}, { timestamps: true });

module.exports = mongoose.model("Customer", customerSchema);