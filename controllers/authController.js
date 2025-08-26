import User from "../models/UserModels.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//register user

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ msg: "Email already in use" });
    }

    const newUser = await User.create({ name, email, password });

    res.status(201).json({
      msg: "User registered",
      user: { id: newUser._id, name: newUser.name },
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error });
  }
};

export const getUser = async (req, res) => {
  const user = req.body;

  try {
    const showUsers = await User.find(user, {
      name: 1,
      photoURL: 1,
      email: 1,
      role: 1,
      _id: 1,
      category: 1,
      createdAt: 1,
    });

    res.status(201).json({
      msg: "These are all the filtered users",
      Users: showUsers,
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error });
  }
};

export const getUserByID = async (req, res) => {
  const { id } = req.params;
  try {
    const showUserByID = await User.find(id, {
      name: 1,
      photoURL: 1,
      email: 1,
      role: 1,
      _id: 1,
      category: 1,
      createdAt: 1,
    });

    if (showUserByID === null) {
      return res.status(404).json({ msg: "User not Found" });
    }

    res.status(201).json({
      msg: "This is the selected user using ID",
      UserByID: showUserByID,
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error });
  }
};

//Edit Profile

export const editUser = async (req, res) => {
  const { id } = req.params;
  const updatedProfile = req.body;

  try {
    const editedUser = await User.findByIdAndUpdate(id, updatedProfile, {
      new: true,
      runValidators: true,
    });

    if (!editedUser) {
      return res.status(404).json({ msg: "User not Found" });
    }
    res.status(201).json({
      msg: "User updated",
      user: { data: editedUser },
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error });
  }
};

//Delete Profile

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  const deletedProfile = req.body;

  try {
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ msg: "User not Found" });
    }
    res.status(201).json({
      msg: "User deleted",
      user: { data: deletedUser },
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error });
  }
};

//Login user

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      Message: "Invalid credentials please fill out all of the lines",
    });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ msg: "Wrong Email or Password" });
    }

    const passCheck = await bcrypt.compare(password, user.password);

    if (!passCheck) {
      return res.status(400).json({ msg: "Wrong Email or Password" });
    }

    console.log(email, passCheck);

    //JWT TOKEN

    const token = jwt.sign(
      { userId: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.status(201).json({
      msg: "User logged in",
      user: { id: user._id, name: user.name, role: user.role, token },
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error });
  }
};

// export const createAdminUser = async (req, res) => {
//   if (req.user.role !== "SuperAdmin") {
//     return res.status(403).json({ message: "Forbidden Access" });
//   }
//   const { name, email, password, role } = req.body;
//   try {
//     const userExists = await User.findOne({ email });

//     if (userExists) {
//       return res.status(400).json({ msg: "Email already in use" });
//     }

//     const newUser = await User.create({ name, email, password, role: "Admin" });

//     res.status(201).json({
//       msg: "New Admin Created",
//       user: { id: newUser._id, name: newUser.name, role: newUser.role },
//     });
//   } catch (error) {
//     res.status(500).json({ msg: "Server error", error });
//   }
// };
