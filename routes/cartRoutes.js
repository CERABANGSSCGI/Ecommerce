import express from "express";
import {
  addToCart,
  cancelTransaction,
  checkOut,
  getCart,
  removeItem,
} from "../controllers/cartControllers.js";
import { protectProduct } from "../middleware/productMiddleware.js";

const cartRouter = express.Router();

cartRouter.route("/add-to-cart").post(protectProduct, addToCart);

cartRouter.route("/remove-from-cart").post(protectProduct, removeItem);

cartRouter.route("/get-cart").get(protectProduct, getCart);

cartRouter.route("/check-out").patch(protectProduct, checkOut);

cartRouter
  .route("/cancel-transaction")
  .delete(protectProduct, cancelTransaction);

export default cartRouter;
