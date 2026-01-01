import User from "../models/User.js";
import { isValidObjectId } from "../utils/isValidObjectId";

const ALLOWED_ROLES = ["admin", "user"];

/**
 * GET all users
 */
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET single user (admin)
 */
export const getUserByIdAdmin = async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  const user = await User.findById(req.params.id).select("-password");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

/**
 * UPDATE user role
 */
export const updateUserRole = async (req, res) => {
  const { role } = req.body;

  if (!ALLOWED_ROLES.includes(role)) {
    return res.status(400).json({ message: "Invalid role value" });
  }

  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  // prevent admin changing own role
  if (req.user._id.toString() === req.params.id) {
    return res.status(400).json({ message: "Admin cannot change own role" });
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true }
  ).select("-password");

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "Role updated successfully", user });
};

/**
 * DELETE user
 */
export const deleteUserByRole = async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  // prevent admin deleting himself
  if (req.user._id.toString() === req.params.id) {
    return res.status(400).json({ message: "Admin cannot delete own account" });
  }

  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "User deleted successfully" });
};
