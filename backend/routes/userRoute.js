import express from "express";

const userRouter = express.Router();

//public routes
import {
  registerUser,
  loginUser,
  getCurrectUser,
  updateProfile,
  changePassword,
} from "../controllers/userController.js";
import authMiddleware from "../middleware/auth.js";

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

//private routes

userRouter.get("/me", authMiddleware, getCurrectUser);
userRouter.put("/updateProfile", authMiddleware, updateProfile);
userRouter.put("/password", authMiddleware, changePassword);

export default userRouter;
