import express from "express";
import { adminOnly, protectProduct } from "../middleware/productMiddleware.js";
import {
  deleteProduct,
  editProduct,
  getProduct,
  getProductByID,
  registerProduct,
} from "../controllers/productsController.js";

const productRouter = express.Router();

//logging in and register

productRouter.use(protectProduct)

productRouter.route("/register-product" ).post(adminOnly, registerProduct);
productRouter.route("/get-product" ).get(getProduct);
productRouter.route("/get-product/id/:id" ).get(getProductByID);
productRouter
  .route("/update-product/id/:id")
  .patch( adminOnly, editProduct);
productRouter
  .route("/delete-product/id/:id")
  .delete(adminOnly, deleteProduct);

//user and admin
// router.route("/edit/id/:id", protect).patch(editUser);
// router.route("/delete/id/:id", protect).delete(deleteUser);

export default productRouter;
