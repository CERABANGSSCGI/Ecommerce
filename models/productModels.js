import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: [true, "Please provide name"],
    },
    photoURL: {
      type: String,
      default:
        "https://res.cloudinary.com/demo/image/upload/v1234567890/default.jpg",
    },
    price: {
      type: Number,
      required: [true, "Please provide price"],
    },
    productDescription: {
      type: String,
      default: "No description",
    },
    category: {
      type: String,
      required: true,
    },
    addedBy: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("products", ProductSchema);

export default Product;
