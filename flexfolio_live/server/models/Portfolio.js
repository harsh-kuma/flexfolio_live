
const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema(
  {
    // OWNER
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // SYSTEM FIELDS
    username: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
      trim: true,
    },

    templateKey: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    templateSlug: {
      type: String,
      required: true,
    },

    // DASHBOARD
    title: {
      type: String,
      default: "Untitled Portfolio",
    },

    thumbnail: {
      type: String,
      default: "",
    },

    isPublished: {
      type: Boolean,
      default: false,
    },

    // EMAIL SECTION
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },

    emailVerified: {
      type: Boolean,
      default: false,
    },

    emailVerificationOtp: String,
    emailVerificationExpires: Date,

    // COMPLETE TEMPLATE DATA
    data: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
      default: {},
    },

    // CUSTOM DOMAIN
    customDomain: {
      type: String,
      lowercase: true,
      trim: true,
      default: undefined,
    },

    pendingDomain: {
      type: String,
      lowercase: true,
      trim: true,
      default: null,
    },

    domainVerificationToken: {
      type: String,
    },

    domainVerified: {
      type: Boolean,
      default: false,
    },

    domainConnectedAt: {
      type: Date,
    },

    domainVerificationError: {
      type: String,
      default: null,
    },

    vercelVerification: [
      {
        type: {
          type: String,
        },
        domain: {
          type: String,
        },
        value: {
          type: String,
        },
        reason: {
          type: String,
        },
      },
    ],
  },
  { timestamps: true }
);

// INDEXES

portfolioSchema.index({ user: 1 });

portfolioSchema.index({ pendingDomain: 1 });

// Allow multiple portfolios without custom domains,
// but prevent duplicate actual custom domains.
portfolioSchema.index(
  { customDomain: 1 },
  {
    unique: true,
    partialFilterExpression: {
      customDomain: { $type: "string" },
    },
  }
);

module.exports = mongoose.model("Portfolio", portfolioSchema);
