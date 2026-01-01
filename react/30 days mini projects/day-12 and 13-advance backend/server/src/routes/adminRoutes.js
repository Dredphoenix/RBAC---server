import express from "express";
import { getUserByRole,getAllUsers,updateUserRole,deleteUserByRole,getUserByIdAdmin } from "../controllers/adminControllers.js";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";


const router = express.Router();

router.get("/users",protect,isAdmin,getAllUsers);
router.get("/users/:id",protect,isAdmin,getUserByRole);
router.patch("/users/:id",protect,isAdmin,updateUserRole);
router.delete("/users/:id",protect,isAdmin,deleteUserByRole);
router.get("/user/:id",protect,isAdmin,getUserByIdAdmin);

export default router;