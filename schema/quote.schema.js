const { Schema, model } = require("mongoose");

const QuoteSchema = new Schema(
  {
    book: {
      type: Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: "Auth",
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = model("Quote", QuoteSchema);