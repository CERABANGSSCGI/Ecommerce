import express from "express";
import {
  deleteUser,
  editUser,
  getUser,
  loginUser,
  registerUser,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

//logging in and register

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);

router.get("/LandingPage", protect, (req, res) => {
  res.json({
    msg: "Successfully logged in. Hello " + `${req.user.role}!`,
    user: req.user,
  });
});

//user and admin

router.route("/edit/id/:id", ).patch(protect, editUser);
router.route("/delete/id/:id", ).delete(protect,deleteUser);
router.route("/get-users", ).get(protect, getUser);

router.post("/logout", (req, res) => {
  res.clearCookie("token");
  console.log("User Logged Out");
  res.json({ msg: "User Logged Out" });
  
});

export default router;
