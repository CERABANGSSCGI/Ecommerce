import mongoose from "mongoose";

export const ItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "products",
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: [1,"At least one in the Cart"],
      default: 1
    },
  },
  { timestamps: true }
);

export const Item = mongoose.model("Item", ItemSchema);