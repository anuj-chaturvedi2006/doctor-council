
const mongoose = require("mongoose");

const studentPackageSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User1",
      required: true,
    },

    package: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Package",
      required: true,
    },

    packageName: {
      type: String,
      required: true,
    },

    // Actual amount paid through Razorpay (in paise)
    amountPaise: {
      type: Number,
      required: true,
    },

    // Original listed package price (in paise)
    packagePricePaise: {
      type: Number,
      default: 0,
    },

    // Credit received from previous package
    creditAmountPaise: {
      type: Number,
      default: 0,
      min: 0,
    },

    currency: {
      type: String,
      default: "INR",
    },

    razorpayOrderId: {
      type: String,
      unique: true,
      sparse: true,
    },

    razorpayPaymentId: {
      type: String,
      unique: true,
      sparse: true,
    },

    razorpaySignature: {
      type: String,
    },

    paymentStatus: {
      type: String,
      enum: ["created", "pending", "paid", "failed"],
      default: "created",
    },

    packageStatus: {
      type: String,
      enum: [
        "inactive",
        "active",
        "expired",
        "upgraded",
      ],
      default: "inactive",
    },

    // Previous package reference
    upgradedFrom: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudentPackage",
      default: null,
    },

    // New package reference (stored on old package)
    upgradedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudentPackage",
      default: null,
    },

    // Upgrade calculation snapshot
    upgradeDetails: {
      usedDays: {
        type: Number,
        default: 0,
      },

      remainingDays: {
        type: Number,
        default: 0,
      },

      previousPackageAmountPaise: {
        type: Number,
        default: 0,
      },

      creditAmountPaise: {
        type: Number,
        default: 0,
      },

      upgradedAt: {
        type: Date,
      },
    },

    startDate: {
      type: Date,
    },

    expiryDate: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "StudentPackage",
  studentPackageSchema
);
