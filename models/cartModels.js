import mongoose from "mongoose";
import {ItemSchema} from "./itemModels.js";

const CartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [ItemSchema],
    status: {
      type: String,
      enum: ["Checked-Out", "On-Going"],
      required: true,
      default: "On-Going",
    },
  },
  { timestamps: true }
);

const Cart = mongoose.model("Cart", CartSchema);

export default Cart;
